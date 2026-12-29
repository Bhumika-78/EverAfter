import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Undo2, Redo2, AlignLeft, AlignCenter, AlignRight, Trash2 } from 'lucide-react';
import World from '../themes/World';
import NavBar from '../components/NavBar';
import LetterPaper from '../components/LetterPaper';
import Envelope from '../components/Envelope';
import Writer from '../components/Writer';
import SharePanel from '../components/SharePanel';
import Glyph from '../components/Glyph';
import Character, { Art, castFor, allPals } from '../themes/characters';
import Reveal from '../components/Reveal';
import { THEMES, NEW_YEAR_VARIANTS, getTheme } from '../themes';
import { OCCASIONS, FONTS, PAPERS, ENVELOPES, STAMPS, SEALS, STICKERS, EMOJI, EXPIRY, ENV_COLORS, ENV_PATTERNS, blankLetter } from '../lib/options';
import { sfx } from '../lib/audio';
import { createLetter, updateLetter, deleteLetter } from '../lib/api';

const KEY = 'ea-draft';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage unavailable */ } };

// History lives in one state object. Rapid edits to the same field merge into one undo step.
function useHistory(initial) {
  const [h, set] = useState(() => ({ past: [], now: initial(), future: [], key: '', at: 0 }));
  const change = (patch, key = '') => set((s) => {
    const now = { ...s.now, ...(typeof patch === 'function' ? patch(s.now) : patch) };
    const t = Date.now(), merge = key && key === s.key && t - s.at < 900;
    return { past: merge ? s.past : [...s.past.slice(-80), s.now], now, future: [], key, at: t };
  });
  const undo = () => set((s) => s.past.length ? { past: s.past.slice(0, -1), now: s.past.at(-1), future: [s.now, ...s.future], key: '', at: 0 } : s);
  const redo = () => set((s) => s.future.length ? { past: [...s.past, s.now], now: s.future[0], future: s.future.slice(1), key: '', at: 0 } : s);
  return [h.now, change, { undo, redo, canUndo: !!h.past.length, canRedo: !!h.future.length }];
}

function Panel({ title, open, onToggle, children }) {
  return (
    <section className="panel">
      <button type="button" className="panel-head" aria-expanded={open} onClick={onToggle}>{title}<span>{open ? '−' : '+'}</span></button>
      {open && <div className="panel-body">{children}</div>}
    </section>
  );
}

export default function Studio() {
  const [params] = useSearchParams();
  const [letter, change, hist] = useHistory(() => {
    const world = params.get('world'), occasion = params.get('occasion');
    const saved = read();
    const base = { ...blankLetter(world || 'ice'), ...saved?.letter };
    if (world) Object.assign(base, { themeId: getTheme(world).id });
    if (world && !saved) base.occasion = blankLetter(world).occasion;
    if (occasion && OCCASIONS.includes(occasion)) base.occasion = occasion;
    return base;
  });
  const [sent, setSent] = useState(() => read()?.sent || null); // { id, token }
  const [panel, setPanel] = useState('buddy');
  const [selected, setSelected] = useState(null);
  const [stage, setStage] = useState('edit'); // edit | ready | sealing | sent | preview
  const [error, setError] = useState('');
  const paperRef = useRef(null);
  const area = useRef(null);
  const theme = getTheme(letter.themeId, letter.variant);
  const cast = castFor(theme.id);
  const [everyone, setEveryone] = useState(false);
  const buddy = allPals().find((p) => p.id === letter.buddy) || cast[0];

  useEffect(() => { write({ letter, sent }); }, [letter, sent]);

  const field = (k) => ({ value: letter[k], onChange: (e) => change({ [k]: e.target.value }, k) });
  const flip = (id) => ({ open: panel === id, onToggle: () => { setPanel(panel === id ? null : id); sfx('page'); } });

  const addSticker = (type) => {
    if (letter.decorations.length >= 40) return;
    const id = Math.random().toString(36).slice(2, 9);
    const n = letter.decorations.length;
    change((l) => ({ decorations: [...l.decorations, { id, type, x: 82 - (n % 5) * 15, y: 92 - (n % 3) * 6, r: ((n % 5) - 2) * 9, s: 1, color: theme.seal }] }));
    setSelected(id); sfx('sparkle');
  };
  const patchDeco = (id, patch) => change((l) => ({ decorations: l.decorations.map((d) => (d.id === id ? { ...d, ...patch } : d)) }), `deco-${id}`);
  const removeDeco = (id = selected) => {
    if (!id) return;
    change((l) => ({ decorations: l.decorations.filter((d) => d.id !== id) }));
    if (selected === id) setSelected(null);
  };
  const clearAllDecos = () => { change({ decorations: [] }); setSelected(null); };
  const sel = letter.decorations.find((d) => d.id === selected);
  const addEmoji = (em) => {
    const el = area.current, at = el?.selectionStart ?? letter.message.length;
    change({ message: (letter.message.slice(0, at) + em + letter.message.slice(el?.selectionEnd ?? at)).slice(0, 3000) });
  };

  const finish = () => {
    if (!letter.message.trim()) { setError('Write a message first. An envelope needs something inside.'); setPanel('words'); return; }
    seal(false);
  };
  const seal = async (asNew = false) => {
    setStage('sealing'); setError(''); sfx('seal');
    try {
      const wait = new Promise((r) => setTimeout(r, 1500));
      let id = asNew ? null : sent;
      if (id) {
        try { await updateLetter(sent.id, sent.token, letter); } catch (e) { if (e.status !== 404) throw e; id = null; }
      }
      if (!id) { const res = await createLetter(letter); id = { id: res.id, token: res.editToken }; }
      await wait;
      setSent(id); setStage('sent'); sfx('sparkle');
    } catch (e) { setError(e.message); setStage('edit'); }
  };
  const remove = async () => {
    if (!window.confirm('Delete this letter? The link will stop working.')) return;
    try { await deleteLetter(sent.id, sent.token); setSent(null); setStage('edit'); } catch (e) { setError(e.message); }
  };
  const fresh = () => { if (window.confirm('Start a new letter? This clears the draft. A sealed letter stays online.')) { change(blankLetter(letter.themeId)); setSent(null); setStage('edit'); } };

  if (stage === 'preview') return <Reveal letter={letter} preview onClose={() => setStage('edit')} />;

  return (
    <World theme={theme} showCharacter={false} className="studio-world">
      <NavBar />
      <main className="studio">
        <aside className="side no-burst">
          <Panel title="Choose your buddy" {...flip('buddy')}>
            <div className="buddies">
              {(everyone ? allPals() : cast).map((p) => <button key={p.id} type="button" className={letter.showCharacter && buddy.id === p.id ? 'on' : ''} aria-pressed={buddy.id === p.id} onClick={() => { change({ buddy: p.id, showCharacter: true }); sfx('character'); }}><svg viewBox="0 0 200 230" aria-hidden="true"><Art id={p.id} /></svg>{p.name}</button>)}
            </div>
            <button type="button" className="btn small" onClick={() => setEveryone(!everyone)}>{everyone ? `Only ${theme.name} buddies` : `See all ${allPals().length} characters`}</button>
            <p className="note">Your buddy delivers the letter in {theme.name}.</p>
          </Panel>
          <Panel title="Envelope cover" {...flip('cover')}>
            <Envelope letter={letter} theme={theme} onClick={() => sfx('open')} label="Envelope preview" />
            <div className="seals" role="group" aria-label="Envelope colour">
              <button type="button" className={!letter.envColor ? 'on' : ''} style={{ background: theme.envelope.body }} onClick={() => change({ envColor: '' })} aria-label="World’s own colour">★</button>
              {ENV_COLORS.map((c) => <button key={c} type="button" className={letter.envColor === c ? 'on' : ''} style={{ background: c }} onClick={() => change({ envColor: c })} aria-label={`Colour ${c}`} />)}
            </div>
            <label>Any colour<input type="color" value={letter.envColor || '#ffc4da'} onChange={(e) => change({ envColor: e.target.value }, 'envColor')} /></label>
            <div className="stickers" role="group" aria-label="Cover design">
              {ENV_PATTERNS.map((p) => (
                <button
                  key={p}
                  type="button"
                  className={letter.envPattern === p ? 'on' : ''}
                  onClick={() => change({ envPattern: p })}
                  aria-label={`${p} design`}
                  title={p === 'world' ? 'World’s own cover' : p[0].toUpperCase() + p.slice(1)}
                >
                  {p === 'plain' ? '∅' : p === 'world' ? '★' : ['gingham', 'stripes', 'dots', 'ribbon'].includes(p) ? <span className={`pat-swatch p-${p}`} aria-hidden="true" /> : <Glyph name={p} size={24} color={theme.seal} />}
                </button>
              ))}
            </div>
            <label>Envelope shape</label>
            <div className="env-shapes" role="group" aria-label="Envelope shape">
              {Object.entries(ENVELOPES).map(([k, v]) => {
                const shapeKey = k === 'theme' ? theme.envelope.style : k;
                return (
                  <button
                    key={k}
                    type="button"
                    className={letter.envelope === k ? 'on' : ''}
                    onClick={() => change({ envelope: k })}
                    aria-pressed={letter.envelope === k}
                  >
                    <span
                      className={`env-mini s-${shapeKey}`}
                      style={{
                        '--mini-body': letter.envColor || theme.envelope.body,
                        '--mini-flap': letter.envColor ? `color-mix(in srgb, ${letter.envColor} 80%, #4b2448)` : theme.envelope.flap,
                        '--mini-accent': theme.accent,
                        '--mini-seal': theme.seal,
                      }}
                      aria-hidden="true"
                    />
                    <span>{v}</span>
                  </button>
                );
              })}
            </div>
          </Panel>
          <Panel title="World" {...flip('world')}>
            <label>World<select value={letter.themeId} onChange={(e) => { change({ themeId: e.target.value, buddy: '' }); }}>{THEMES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></label>
            {letter.themeId === 'newyear' && <label>New Year style<select {...field('variant')}>{Object.entries(NEW_YEAR_VARIANTS).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}</select></label>}
          </Panel>
          <Panel title="Who it’s for" {...flip('who')}>
            <label>To (optional)<input {...field('to')} maxLength={60} placeholder="Their name" /></label>
            <label>From (optional)<input {...field('from')} maxLength={60} placeholder="Your name" /></label>
            <label>Date (optional)<input {...field('date')} maxLength={40} placeholder="1 January 2027" /></label>
            <label>Sign-off (optional)<input {...field('signature')} maxLength={60} placeholder="Leave empty for none" /></label>
          </Panel>
          <Panel title="Your words" {...flip('words')}>
            <label>Title<input {...field('title')} maxLength={80} placeholder="Something to smile about" /></label>
            <div className="toolbar">
              <button type="button" className="icon-btn" onClick={hist.undo} disabled={!hist.canUndo} aria-label="Undo"><Undo2 size={18} /></button>
              <button type="button" className="icon-btn" onClick={hist.redo} disabled={!hist.canRedo} aria-label="Redo"><Redo2 size={18} /></button>
              {[['left', AlignLeft], ['center', AlignCenter], ['right', AlignRight]].map(([a, I]) => <button key={a} type="button" className={`icon-btn ${letter.align === a ? 'on' : ''}`} onClick={() => change({ align: a })} aria-label={`Align ${a}`} aria-pressed={letter.align === a}><I size={18} /></button>)}
            </div>
            <label>Message<textarea ref={area} rows={7} maxLength={3000} {...field('message')} placeholder="Dear you…" /></label>
            <small>{letter.message.length} / 3000</small>
            <div className="emoji">{EMOJI.map((e) => <button key={e} type="button" onClick={() => addEmoji(e)} aria-label={`Insert ${e}`}>{e}</button>)}</div>
            <details><summary>Magically write for me</summary><Writer letter={letter} onUse={(message) => change({ message: message.slice(0, 3000) })} /></details>
          </Panel>
          <Panel title="Handwriting" {...flip('font')}>
            <div className="fonts">
              {Object.entries(FONTS).map(([k, [name, family]]) => <button key={k} type="button" className={(letter.font || theme.font) === k ? 'on' : ''} onClick={() => change({ font: k })}><span style={{ fontFamily: family }}>{letter.to ? `Dear ${letter.to}` : 'Dear you'}</span><small>{name}</small></button>)}
            </div>
            <label>Size<input type="range" min="15" max="28" value={letter.size} onChange={(e) => change({ size: +e.target.value }, 'size')} /></label>
          </Panel>
        </aside>

        <div className="stage">
          {letter.showCharacter && <div className="buddy-spot no-burst"><Character id={buddy.id} showLabel onPoke={() => sfx('character')} /></div>}
          <LetterPaper ref={paperRef} letter={letter} theme={theme} editable={stage === 'edit'} selected={selected} onSelect={setSelected} onMove={patchDeco} onRemove={removeDeco} />
          {sel && stage === 'edit' && (
            <div className="deco-bar no-burst">
              <label>Turn<input type="range" min="-180" max="180" value={sel.r} onChange={(e) => patchDeco(sel.id, { r: +e.target.value })} /></label>
              <label>Size<input type="range" min="0.4" max="3.5" step="0.1" value={sel.s} onChange={(e) => patchDeco(sel.id, { s: +e.target.value })} /></label>
              <button type="button" className="del-btn" onClick={() => removeDeco(sel.id)} aria-label="Delete sticker"><Trash2 size={16} /> Delete</button>
            </div>
          )}
          {error && <p className="error" role="alert">{error}</p>}
          <div className="actions no-burst">
            <button type="button" className="btn primary" onClick={finish}>Seal and send</button>
            <button type="button" className="btn" onClick={() => setStage('preview')}>Preview the opening</button>
            <button type="button" className="btn" onClick={fresh}>New letter</button>
          </div>
        </div>

        <aside className="side no-burst">
          <Panel title="Paper, stamp and seal" {...flip('paper')}>
            <label>Paper<select {...field('paper')}>{Object.entries(PAPERS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
            <label>Stamp<select {...field('stamp')}>{STAMPS.map((k) => <option key={k} value={k}>{k === 'theme' ? 'World’s own' : k === 'initials' ? 'My initials' : k[0].toUpperCase() + k.slice(1)}</option>)}</select></label>
            {letter.stamp === 'initials' && <label>Initials<input {...field('initials')} maxLength={3} /></label>}
            <div className="seals" role="group" aria-label="Wax seal colour">
              {Object.entries(SEALS).map(([k, c]) => <button key={k} type="button" className={letter.seal === k ? 'on' : ''} style={{ background: c || theme.seal }} onClick={() => { change({ seal: k }); sfx('seal'); }} aria-label={k === 'theme' ? 'World’s own seal' : `${k} seal`}>{k === 'theme' ? '★' : ''}</button>)}
            </div>
          </Panel>
          <Panel title="Stickers" {...flip('stickers')}>
            <p className="note">Tap to add, then drag on the letter. Tap the red × on a sticker to delete it.</p>
            <div className="stickers">
              {[...theme.decor, ...STICKERS.filter((s) => !theme.decor.includes(s))].map((s) => <button key={s} type="button" onClick={() => addSticker(s)} aria-label={`Add ${s} sticker`}><Glyph name={s} size={28} color={theme.seal} /></button>)}
            </div>
            {letter.decorations.length > 0 && (
              <div className="sticker-actions">
                {sel && <button type="button" className="btn small" onClick={() => removeDeco(sel.id)}><Trash2 size={14} /> Remove selected</button>}
                <button type="button" className="btn small" onClick={clearAllDecos}>Clear all ({letter.decorations.length})</button>
              </div>
            )}
          </Panel>
          <Panel title="Buddy and link" {...flip('more')}>
            <label className="row"><span>Show the buddy</span><input type="checkbox" checked={letter.showCharacter} onChange={(e) => change({ showCharacter: e.target.checked })} /></label>
            <label>Link expires<select {...field('expiry')}>{Object.entries(EXPIRY).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
          </Panel>
        </aside>
      </main>

      <AnimatePresence>
        {(stage === 'sealing' || stage === 'sent') && (
          <motion.div className="overlay no-burst" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="dialog" role="dialog" aria-modal="true" initial={{ y: 40 }} animate={{ y: 0 }}>
              {stage === 'sealing' && (
                <div className="sealing" role="status">
                  <motion.div initial={{ y: -120, opacity: 0 }} animate={{ y: 0, opacity: 1 }}><Envelope letter={letter} theme={theme} /></motion.div>
                  <motion.span className="stamp-down" style={{ background: theme.seal }} initial={{ scale: 3.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.8, type: 'spring', stiffness: 220 }}><Glyph name={theme.stamp} size={34} color="#fff" /></motion.span>
                  <p>Pressing the seal…</p>
                </div>
              )}
              {stage === 'sent' && sent && (
                <>
                  <SharePanel id={sent.id} onEdit={() => setStage('edit')} onDelete={remove} />
                  <button type="button" className="btn" onClick={() => setStage('edit')}>Close</button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </World>
  );
}
