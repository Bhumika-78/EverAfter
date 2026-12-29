// The opening ritual. Each kind of world is unlocked in its own way; then the envelope appears.
import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Glyph from '../components/Glyph';
import { rnd } from './Particles';
import { sfx } from '../lib/audio';

const RITUAL = {
  ice: ['crystal', 'Tap the frozen crystal to break the spell'], christmas: ['gift', 'Unwrap your present'], kitty: ['gift', 'Pull the ribbon'], teddy: ['gift', 'Open the box'], chatcat: ['gift', 'Something is moving in there. Tap!'], glam: ['gift', 'Unbox it, superstar'],
  wizard: ['candles', 'Light the candles to call the owl'], vampire: ['candles', 'Light the candles, if you dare'], academia: ['candles', 'Light the reading candles'], midnight: ['candles', 'Light three candles'],
  doom: ['storm', 'Wake the three runes to open the citadel gate'], coffee: ['candles', 'Light the café candles'], idol: ['curtain', 'Raise the curtain on your show'], yesterday: ['gift', 'Untie the old parcel'], cyber: ['scan', 'Hold to jack in'], space: ['scan', 'Hold to launch'], hero: ['scan', 'Hold to light the beacon'], detective: ['scan', 'Hold to dust for fingerprints'], retro: ['scan', 'Hold to load the tape'],
  fairy: ['bloom', 'Tap to wake the flower'], forest: ['bloom', 'Tap the sleeping bud'], sakura: ['bloom', 'Tap to make it bloom'], roses: ['bloom', 'Tap the rose'],
  ocean: ['shell', 'Tap the shell'], mermaid: ['shell', 'Tap the mermaid’s shell'], dino: ['egg', 'Tap! Something is hatching'],
  princess: ['curtain', 'Draw the royal curtains'], royal: ['curtain', 'Open the court curtains'], paris: ['curtain', 'Open the café curtains'], anime: ['curtain', 'Slide the door open'],
  galaxy: ['stars', 'Catch the stars'], cloud: ['stars', 'Gather the stars'], newyear: ['stars', 'Tap the stars to light the fireworks'],
};
export const ritualFor = (id) => RITUAL[id] || ['gift', 'Tap to open'];
const NEED = { crystal: 3, gift: 2, candles: 3, scan: 100, bloom: 3, shell: 2, egg: 4, curtain: 1, stars: 5, storm: 3 };

export default function Ceremony({ theme, onDone }) {
  const [kind, hint] = ritualFor(theme.id);
  const [n, setN] = useState(0);
  const need = NEED[kind];
  const done = n >= need;
  const hold = useRef(null);
  const a = theme.accent;
  useEffect(() => { if (!done) return undefined; sfx('open'); sfx('sparkle'); const t = setTimeout(onDone, 1300); return () => clearTimeout(t); }, [done]); // eslint-disable-line
  useEffect(() => () => clearInterval(hold.current), []);
  const tap = () => { if (done || kind === 'scan' || kind === 'stars') return; setN(n + 1); sfx(kind === 'storm' ? 'firework' : kind === 'egg' || kind === 'crystal' ? 'seal' : 'character'); };
  const press = () => { if (kind !== 'scan' || done) return; clearInterval(hold.current); sfx('page'); hold.current = setInterval(() => setN((v) => Math.min(100, v + 4)), 50); };
  const release = () => { clearInterval(hold.current); if (kind === 'scan') setN((v) => (v >= 100 ? v : 0)); };

  let art;
  if (kind === 'crystal') art = (
    <motion.g animate={done ? { scale: 1.5, opacity: 0 } : { rotate: n ? [0, -5, 5, -3, 0] : 0 }} key={n} style={{ originX: '50%', originY: '50%' }}>
      <path d="M150 20 240 100 225 215 150 285 75 215 60 100Z" fill="#bfe9ff" opacity=".85" stroke="#fff" strokeWidth="5" />
      <path d="M150 20 180 110 150 285 120 110ZM60 100l60 10-45 105M240 100l-60 10 45 105" fill="none" stroke="#fff" strokeWidth="3" opacity=".8" />
      <g transform="translate(118 122) scale(.64)" color="#5aa9e8"><Glyph name="snowflake" size={100} /></g>
      {n > 0 && <path d="M150 60l-20 50 34 30-28 46" fill="none" stroke="#1d5e9e" strokeWidth="4" />}
      {n > 1 && <path d="M90 130l50 26-10 40M215 120l-48 40 30 40" fill="none" stroke="#1d5e9e" strokeWidth="4" />}
    </motion.g>);
  if (kind === 'gift') art = (
    <g>
      <motion.g animate={{ y: done ? -130 : n ? -16 : 0, rotate: done ? -25 : 0, opacity: done ? 0 : 1 }}>
        <rect x="45" y="90" width="210" height="50" rx="10" fill={theme.envelope.flap} stroke="#4a2f45" strokeWidth="4" />
        <rect x="132" y="90" width="36" height="50" fill={a} />
        {n === 0 && <path d="M150 90c-30-60-90-30-50-4 16 8 34 6 50 4Zm0 0c30-60 90-30 50-4-16 8-34 6-50 4Z" fill={a} stroke="#4a2f45" strokeWidth="4" />}
      </motion.g>
      <rect x="62" y="136" width="176" height="134" rx="10" fill={theme.envelope.body} stroke="#4a2f45" strokeWidth="4" />
      <rect x="132" y="136" width="36" height="134" fill={a} />
    </g>);
  if (kind === 'candles') art = (
    <g>
      {[70, 150, 230].map((x, i) => (
        <g key={x}>
          <rect x={x - 22} y={150 - (i === 1 ? 30 : 0)} width="44" height={110 + (i === 1 ? 30 : 0)} rx="8" fill="#f7ecd2" stroke="#4a2f45" strokeWidth="4" />
          <path d={`M${x} ${150 - (i === 1 ? 30 : 0)}v-12`} stroke="#4a2f45" strokeWidth="4" />
          {n > i && <g className="flicker"><circle cx={x} cy={110 - (i === 1 ? 30 : 0)} r="40" fill="#ffd45c" opacity=".3" /><path d={`M${x} ${75 - (i === 1 ? 30 : 0)}c24 28 18 62 0 62s-24-34 0-62Z`} fill="#ffb02e" /></g>}
        </g>))}
    </g>);
  if (kind === 'scan') art = (
    <g>
      <circle cx="150" cy="150" r="118" fill="#0b0f1c" opacity=".85" />
      <circle cx="150" cy="150" r="118" fill="none" stroke="#ffffff30" strokeWidth="14" />
      <circle cx="150" cy="150" r="118" fill="none" stroke={a} strokeWidth="14" strokeDasharray={`${(n / 100) * 741} 741`} transform="rotate(-90 150 150)" strokeLinecap="round" />
      <circle className="pulse" cx="150" cy="150" r="88" fill="none" stroke={a} strokeWidth="2" strokeDasharray="6 10" />
      <g transform="translate(95 80) scale(1.1)"><Glyph name={theme.stamp} size={100} color={a} /></g>
      <text x="150" y="232" textAnchor="middle" fill={a} fontSize="26" fontFamily="'Special Elite', monospace">{n}%</text>
    </g>);
  if (kind === 'bloom') art = (
    <g>
      <path d="M150 190v100M150 260q-60 0-70-46 56-4 70 46q60 0 70-46-56-4-70 46" stroke="#3f8a4a" strokeWidth="9" fill="#5cb368" />
      {[-80, 80, -50, 50, -22, 22, 0].map((r, i) => (
        <g key={r} transform="translate(150 196)"><motion.path d="M0 0C-52-40-46-126 0-156 46-126 52-40 0 0Z" fill={i % 2 ? a : theme.envelope.flap} stroke="#fff" strokeWidth="3" initial={false} animate={{ rotate: r * (n / need) * (done ? 1.35 : 1) + r * 0.08, scale: done ? 1.15 : 0.82 + n * 0.05 }} transition={{ type: 'spring', stiffness: 60 }} style={{ originX: '50%', originY: '100%' }} /></g>))}
      <motion.circle cx="150" cy="150" r="30" fill="#ffe27a" initial={{ opacity: 0 }} animate={{ opacity: done ? 1 : 0 }} />
    </g>);
  if (kind === 'shell') art = (
    <g>
      <motion.g animate={{ rotate: done ? -46 : n ? -12 : 0, y: done ? -30 : 0 }} style={{ originX: '50%', originY: '100%' }}><path d="M150 205 30 130C35 10 265 10 270 130Z" fill="#ffc2dc" stroke="#4a2f45" strokeWidth="4" /><path d="M150 205 70 60M150 205V34M150 205l80-145M150 205 40 110M150 205l110-95" stroke="#fff" strokeWidth="5" opacity=".7" /></motion.g>
      <circle className="flicker" cx="150" cy="200" r="28" fill="#fffaf2" opacity={n ? 1 : 0} />
      <path d="M30 205c5 95 235 95 240 0q-120 40-240 0Z" fill="#f7a8cc" stroke="#4a2f45" strokeWidth="4" />
    </g>);
  if (kind === 'egg') art = (
    <motion.g key={n} animate={{ rotate: n && !done ? [0, -10, 9, -5, 0] : 0 }} style={{ originX: '50%', originY: '100%' }}>
      {done ? <><motion.path d="M70 150c5-90 45-125 80-125s75 35 80 125l-30-20-25 24-25-24-25 24-25-24Z" fill="#fff6dc" stroke="#4a2f45" strokeWidth="4" initial={{ y: 0 }} animate={{ y: -90, rotate: -20 }} /><path d="M70 160c0 70 35 115 80 115s80-45 80-115l-30-20-25 24-25-24-25 24-25-24Z" fill="#fff6dc" stroke="#4a2f45" strokeWidth="4" /></>
        : <ellipse cx="150" cy="160" rx="85" ry="118" fill="#fff6dc" stroke="#4a2f45" strokeWidth="4" />}
      {!done && [[110, 110], [185, 190], [130, 220]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="17" fill="#8fd672" />)}
      {!done && n > 0 && <path d="M68 160l30-18 24 22 28-24" fill="none" stroke="#4a2f45" strokeWidth="4" />}
      {!done && n > 1 && <path d="M150 140l26 24 26-20 30 14M122 164l-8 36" fill="none" stroke="#4a2f45" strokeWidth="4" />}
    </motion.g>);
  if (kind === 'storm') art = (
    <g>
      <path d="M45 290V130a105 105 0 0 1 210 0v160Z" fill="#35f0a0" />
      <circle className="pulse" cx="150" cy="170" r="50" fill="#eafff5" />
      {[-1, 1].map((d) => <motion.g key={d} initial={false} animate={{ x: done ? d * 100 : 0, opacity: done ? 0.25 : 1 }} transition={{ duration: 1 }}><path d={d < 0 ? 'M45 290V130a105 105 0 0 1 105-105v265Z' : 'M255 290V130A105 105 0 0 0 150 25v265Z'} fill="#122b24" stroke="#c9a23a" strokeWidth="5" />{[80, 150, 250].map((y) => <path key={y} d={`M${d < 0 ? 58 : 162} ${y}h80`} stroke="#c9a23a" strokeWidth="3" opacity=".6" />)}</motion.g>)}
      {!done && [[90, 205], [150, 120], [210, 205]].map(([x, y], i) => <g key={x}><circle cx={x} cy={y} r="27" fill={n > i ? '#35f0a0' : '#0a1a15'} stroke="#c9a23a" strokeWidth="4" /><g transform={`translate(${x - 16} ${y - 16})`}><Glyph name={['moon', 'bolt', 'crown'][i]} size={32} color={n > i ? '#06140f' : '#4f8a74'} /></g></g>)}
      {n > 0 && <path key={n} className="strike" d="M170-40 120 70l44-6-50 100" fill="none" stroke="#d8fff0" strokeWidth="7" />}
    </g>);
  if (kind === 'curtain') art = (
    <g>
      <circle className="pulse" cx="150" cy="150" r="80" fill="#fff5c8" opacity=".85" />
      <g transform="translate(100 100)"><Glyph name={theme.stamp} size={100} color={a} /></g>
      {[1, -1].map((d) => <motion.g key={d} initial={false} animate={{ scaleX: done ? 0.18 : 1 }} transition={{ duration: 1.1 }} style={{ originX: d > 0 ? '0%' : '100%' }}><path d={d > 0 ? 'M20 30h132q-14 130 0 250H20Z' : 'M280 30H148q14 130 0 250h132Z'} fill={theme.envelope.flap} /><path d={d > 0 ? 'M50 30v250M86 30q-14 130 0 250M122 30q-14 130 0 250' : 'M250 30v250M214 30q14 130 0 250M178 30q14 130 0 250'} stroke="#0004" strokeWidth="10" fill="none" /></motion.g>)}
      <path d="M10 18h280v28q-35 34-70 0-35 34-70 0-35 34-70 0-35 34-70 0Z" fill="#c99b2e" />
    </g>);
  if (kind === 'stars') art = (
    <g>
      <path d={[[60, 80], [230, 60], [150, 150], [70, 235], [240, 220]].slice(0, n).map((p, i) => `${i ? 'L' : 'M'}${p}`).join('')} fill="none" stroke="#fff" strokeWidth="2.500" strokeDasharray="6 7" />
      {[[60, 80], [230, 60], [150, 150], [70, 235], [240, 220]].map(([x, y], i) => (
        <g key={i} role="button" tabIndex={0} aria-label={`Star ${i + 1}`} onClick={() => { if (i === n) { setN(n + 1); sfx(theme.id === 'newyear' ? 'firework' : 'sparkle'); } }} onKeyDown={(e) => e.key === 'Enter' && i === n && setN(n + 1)} style={{ cursor: 'pointer' }}>
          <circle cx={x} cy={y} r="34" fill="transparent" />
          <g transform={`translate(${x - 28} ${y - 28})`}><g className={i === n ? 'pulse' : ''}><Glyph name={i < n && theme.id === 'newyear' ? 'firework' : 'star'} size={56} color={i <= n ? a : '#ffffff55'} /></g></g>
        </g>))}
    </g>);

  return (
    <div className="ceremony no-burst">
      <div className="ritual" onClick={tap} onPointerDown={press} onPointerUp={release} onPointerLeave={release} onContextMenu={(e) => e.preventDefault()}
        {...(kind === 'stars' ? {} : { role: 'button', tabIndex: 0, 'aria-label': hint, onKeyDown: (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); if (kind === 'scan') setN(100); else tap(); } })}>
        <div className="rays-burst" style={{ '--c': a }} />
        <svg viewBox="0 0 300 300" width="100%">{art}</svg>
        {done && <div className="explode" aria-hidden="true">{Array.from({ length: 26 }, (_, i) => <span key={i} style={{ '--x': `${(rnd(i, 1) - 0.5) * 520}px`, '--y': `${(rnd(i, 2) - 0.6) * 520}px`, animationDelay: `${rnd(i, 3) * 0.25}s` }}><Glyph name={theme.particles.type === 'rain' ? 'sparkle' : theme.particles.type} size={16 + rnd(i, 4) * 24} color={[a, '#fff', theme.envelope.flap][i % 3]} /></span>)}</div>}
      </div>
      <p className="hint-line">{done ? 'Here it comes…' : hint}</p>
    </div>
  );
}
