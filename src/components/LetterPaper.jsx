import { forwardRef, useRef } from 'react';
import { RotateCw, Maximize2 } from 'lucide-react';
import Glyph from './Glyph';
import { FONTS, SEALS } from '../lib/options';

const EDGE = { barbie: 'gilt', coffee: 'stitch', idol: 'neon', yesterday: 'stitch', ice: 'ice', christmas: 'candy', kitty: 'dash', chatcat: 'dash', teddy: 'stitch', wizard: 'gilt', royal: 'gilt', princess: 'gilt', newyear: 'gilt', doom: 'gilt', detective: 'hazard', cyber: 'neon', retro: 'neon', hero: 'candy', glam: 'neon', fairy: 'dot', sakura: 'dot', roses: 'dot', forest: 'stitch', dino: 'stitch', ocean: 'wave', mermaid: 'wave', galaxy: 'neon', space: 'neon' };
export function Stamp({ letter, theme, size = 64 }) {
  const name = letter.stamp === 'theme' ? theme.stamp : letter.stamp;
  return (
    <div className="stamp" style={{ width: size, height: size * 1.18 }}>
      <div style={{ background: theme.seal }}>
        {name === 'initials' ? <b style={{ fontSize: size * 0.34 }}>{(letter.initials || letter.from || 'EA').slice(0, 3).toUpperCase()}</b> : <Glyph name={name} size={size * 0.55} color="#fff" />}
        <small>{theme.id === 'newyear' ? '2027' : 'Everafter'}</small>
      </div>
    </div>
  );
}
export const sealColor = (letter, theme) => SEALS[letter.seal] || theme.seal;

// The stationery. Used by the studio preview, the recipient reveal and the exports.
const LetterPaper = forwardRef(function LetterPaper({ letter, theme, editable, selected, onSelect, onMove, onRemove, children }, ref) {
  const box = useRef(null);
  const drag = useRef(null);
  const paper = letter.paper === 'theme' ? theme.paper : letter.paper;
  const [, family, scale] = FONTS[letter.font || theme.font] || FONTS.serif;
  const px = letter.size * scale;

  const start = (e, d, mode) => {
    if (!editable) return;
    e.preventDefault(); e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    onSelect(d.id);
    const r = box.current.getBoundingClientRect();
    const el = e.currentTarget.closest('.deco').getBoundingClientRect();
    const cx = el.left + el.width / 2, cy = el.top + el.height / 2;
    drag.current = { mode, d: { ...d }, r, cx, cy, x: e.clientX, y: e.clientY, a: Math.atan2(e.clientY - cy, e.clientX - cx), dist: Math.hypot(e.clientX - cx, e.clientY - cy) || 1 };
  };
  const move = (e) => {
    const g = drag.current;
    if (!g) return;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    if (g.mode === 'move') onMove(g.d.id, { x: clamp(g.d.x + ((e.clientX - g.x) / g.r.width) * 100, 0, 100), y: clamp(g.d.y + ((e.clientY - g.y) / g.r.height) * 100, 0, 100) });
    else onMove(g.d.id, { r: Math.round(g.d.r + ((Math.atan2(e.clientY - g.cy, e.clientX - g.cx) - g.a) * 180) / Math.PI), s: clamp((g.d.s * Math.hypot(e.clientX - g.cx, e.clientY - g.cy)) / g.dist, 0.4, 3.5) });
  };
  const end = () => { drag.current = null; };

  return (
    <div ref={ref} className="paper-wrap">
      <div ref={box} className={`paper paper-${paper} edge-${EDGE[theme.id] || 'double'}`} style={{ '--seal': sealColor(letter, theme), '--edge': theme.seal, '--edge2': theme.accent }} onPointerDown={() => onSelect?.(null)}>
        {['tl', 'tr', 'bl', 'br'].map((p, i) => <span key={p} className={`corner ${p}`} aria-hidden="true"><Glyph name={theme.decor[i % 3]} size="100%" color={i % 2 ? theme.accent : theme.seal} /></span>)}
        <span className="watermark" aria-hidden="true"><Glyph name={theme.stamp} size="100%" color={theme.seal} /></span>
        <div className="paper-top">
          <span className="date">{letter.date}</span>
          <Stamp letter={letter} theme={theme} />
        </div>
        {letter.title && <h2 style={{ fontFamily: family, fontSize: `clamp(20px, ${(px * 1.5) / 5.6}cqw, ${px * 1.5}px)`, textAlign: letter.align }}>{letter.title}</h2>}
        <div className="ink" style={{ fontFamily: family, fontSize: `clamp(14px, ${px / 5.6}cqw, ${px}px)`, textAlign: letter.align }}>
          {letter.to && <p className="salute">To {letter.to},</p>}
          {children ?? (letter.message ? <p className="body">{letter.message}</p> : <p className="body hint">Your words will appear here as you write them.</p>)}
          {(letter.from || letter.signature) && <p className="sign">{letter.signature}{letter.signature && letter.from && <br />}{letter.from}</p>}
        </div>
        <div className="seal" aria-hidden="true"><Glyph name={theme.stamp} size="55%" color="rgba(255,255,255,.75)" /></div>
        {letter.decorations.map((d) => (
          <div key={d.id} className={`deco ${selected === d.id ? 'on' : ''} ${editable ? 'editable' : ''}`} style={{ left: `${d.x}%`, top: `${d.y}%`, width: `${d.s * 11}cqw`, height: `${d.s * 11}cqw`, transform: `translate(-50%,-50%) rotate(${d.r}deg)` }}
            onPointerDown={(e) => start(e, d, 'move')} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
            <Glyph name={d.type} size="100%" color={d.color} />
            {editable && selected === d.id && (
              <>
                {onRemove && (
                  <button
                    type="button"
                    className="deco-del"
                    data-noexport
                    onPointerDown={(e) => { e.stopPropagation(); }}
                    onClick={(e) => { e.stopPropagation(); onRemove(d.id); }}
                    aria-label="Delete sticker"
                    title="Delete sticker"
                  >
                    ×
                  </button>
                )}
                <span className="handle" data-noexport onPointerDown={(e) => start(e, d, 'spin')} onPointerMove={(e) => { e.stopPropagation(); move(e); }} onPointerUp={end} title="Drag to rotate and resize"><RotateCw size={12} /><Maximize2 size={12} /></span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
});
export default LetterPaper;
