import { useMemo } from 'react';
import Glyph from '../components/Glyph';
// Deterministic pseudo-random so particles do not jump on re-render.
export const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
export default function Particles({ config, dense = 1 }) {
  const { type, colors, motion, count } = config;
  const items = useMemo(() => {
    const n = Math.round(count * dense * (typeof window !== 'undefined' && window.innerWidth < 640 ? 0.55 : 1));
    return Array.from({ length: n }, (_, i) => {
      const big = type === 'rain' ? 26 : ['confetti', 'spark', 'ember'].includes(type) ? 9 : 15;
      const dur = (type === 'rain' ? 1.1 : motion === 'twinkle' ? 2.5 : 9) * (0.7 + rnd(i, 3));
      return { left: rnd(i, 1) * 100, top: rnd(i, 2) * 100, size: big * (0.5 + rnd(i, 4)), dur, delay: -rnd(i, 5) * dur, color: colors[i % colors.length] };
    });
  }, [type, colors, motion, count, dense]);
  return (
    <div className="particles" aria-hidden="true">
      {items.map((p, i) => (
        <span key={i} className={`pt pt-${motion}`} style={{ left: `${p.left}%`, top: ['fall', 'rise', 'drift'].includes(motion) ? 0 : `${p.top}%`, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }}>
          <Glyph name={type} size={p.size} color={p.color} />
        </span>
      ))}
    </div>
  );
}
