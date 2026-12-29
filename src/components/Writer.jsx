import { useEffect, useState } from 'react';
import { Wand2 } from 'lucide-react';
import { generate, refine, TONES, LENGTHS } from '../lib/messages';
import { aiStatus, aiGenerate } from '../lib/api';
import { sfx } from '../lib/audio';

export default function Writer({ letter, onUse }) {
  const [s, set] = useState({ tone: 'Heartfelt', length: 'Medium', seed: 0, memory: '' });
  const [draft, setDraft] = useState('');
  const [ai, setAi] = useState(false);
  const [useAi, setUseAi] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { aiStatus().then((r) => setAi(!!r.enabled)); }, []);

  const run = async (action) => {
    const next = refine(action, s);
    set(next); setError(''); sfx('sparkle');
    const input = { ...next, occasion: letter.occasion, recipientType: letter.recipientType, to: letter.to };
    if (useAi) {
      setBusy(true);
      try { setDraft((await aiGenerate({ ...input, action, draft })).message); } catch (e) { setError(e.message); } finally { setBusy(false); }
    } else setDraft(generate(input));
  };
  return (
    <div className="writer">
      <div className="two">
        <label>Tone<select value={s.tone} onChange={(e) => set({ ...s, tone: e.target.value })}>{TONES.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label>Length<select value={s.length} onChange={(e) => set({ ...s, length: e.target.value })}>{LENGTHS.map((t) => <option key={t}>{t}</option>)}</select></label>
      </div>
      <label>A shared memory, to make it personal<input value={s.memory} maxLength={120} placeholder="the night we missed the last bus" onChange={(e) => set({ ...s, memory: e.target.value })} /></label>
      {ai && <label className="row"><span>Write with AI (sends these details to the AI provider)</span><input type="checkbox" checked={useAi} onChange={(e) => setUseAi(e.target.checked)} /></label>}
      <button type="button" className="btn primary" disabled={busy} onClick={() => run('new')}><Wand2 size={16} /> {busy ? 'Writing…' : 'Magically write for me'}</button>
      {error && <p className="error" role="alert">{error}</p>}
      {draft && (
        <>
          <div className="draft">{draft}</div>
          <div className="chips">
            {[['another', 'Generate another'], ['funnier', 'Make it funnier'], ['emotional', 'More emotional'], ['personal', 'More personal'], ['shorten', 'Shorten'], ['expand', 'Expand']].map(([k, l]) => <button key={k} type="button" className="chip" disabled={busy} onClick={() => run(k)}>{l}</button>)}
          </div>
          <button type="button" className="btn primary" onClick={() => onUse(draft)}>Use this message</button>
        </>
      )}
    </div>
  );
}
