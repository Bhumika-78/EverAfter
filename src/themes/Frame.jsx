// Foreground dressing that hangs around the screen, so each world surrounds the visitor.
import Glyph from '../components/Glyph';
import { rnd } from './Particles';

const F = (kind, glyph, colors) => ({ kind, glyph, colors });
const FRAMES = {
  ice: F('icicle', 'snowflake', ['#e8fbff', '#a8dcff']), wizard: F('hang', 'candle', ['#fff']), kitty: F('bunting', 'heart', ['#ff7fab', '#8fe0cf', '#ffd45c']),
  chatcat: F('bunting', 'paw', ['#ffe066', '#ff8fb3', '#6ee7d8']), doom: F('hang', 'bolt', ['#35f0a0', '#ffd45c']), idol: F('bulbs', 'star', ['#7df3ff', '#ff7d8f', '#ffe45e']), coffee: F('bulbs', 'heart', ['#ffca7a', '#ffe2b0']), yesterday: F('bunting', 'feather', ['#f3ddb4', '#c4694a', '#ffe2a8']), fairy: F('vine', 'flower', ['#ffd1f0', '#fff3a0']),
  forest: F('vine', 'leaf', ['#8fce6a', '#d8f47a']), glam: F('bulbs', 'sparkle', ['#fff1a8', '#fff']), princess: F('hang', 'crown', ['#ffe29a', '#ffb3d9']),
  anime: F('hang', 'flower', ['#fff', '#ffc2d4']), hero: F('bunting', 'bolt', ['#ffd23f', '#ff5a5f']), galaxy: F('hang', 'planet', ['#ffb38a', '#b7a6ff', '#8fd9ff']),
  vampire: F('hang', 'bat', ['#1a0408']), academia: F('vine', 'leaf', ['#a8843f', '#7a5a2a']), sakura: F('vine', 'flower', ['#ff9dbb', '#ffd0de']),
  royal: F('bunting', 'crown', ['#f5d06f', '#c2185b']), paris: F('bulbs', 'heart', ['#ffd99a']), ocean: F('hang', 'shell', ['#ffc2b0', '#fff2d6']),
  space: F('hang', 'rocket', ['#fff', '#6fe3ff']), retro: F('bunting', 'star', ['#3df5e0', '#ff4fa3', '#ffe45e']), christmas: F('bulbs', 'tree', ['#ff5a5f', '#ffd166', '#7ee08a', '#8fd9ff']),
  newyear: F('bunting', 'star', ['#ffd66b', '#fff', '#ff8ac2']), teddy: F('bunting', 'bow', ['#e8747a', '#b0713a', '#8fc0a9']), cloud: F('hang', 'cloud', ['#fff']),
  midnight: F('hang', 'moon', ['#ffe9c4', '#ff9ebb']), roses: F('vine', 'rose', ['#c2263f', '#f2768a']), cyber: F('tape', 'sparkle', ['#00f0d0']),
  detective: F('tape', 'magnifier', ['#f0c36a']), dino: F('vine', 'leaf', ['#2f8a46', '#7ab648']), mermaid: F('vine', 'shell', ['#ffb3e6', '#9be8d8']),
};

export default function Frame({ id }) {
  const f = FRAMES[id];
  if (!f) return null;
  const col = (i) => f.colors[i % f.colors.length];
  const items = Array.from({ length: 14 }, (_, i) => i);
  return (
    <div className={`frame frame-${f.kind}`} aria-hidden="true">
      {f.kind === 'icicle' && <svg className="icicles" viewBox="0 0 1000 90" preserveAspectRatio="none">{Array.from({ length: 36 }, (_, i) => <path key={i} d={`M${i * 28} 0h34L${i * 28 + 16} ${20 + rnd(i, 5) * 66}Z`} fill={col(i)} opacity=".88" />)}</svg>}
      {f.kind === 'tape' && <><div className="tape t1" style={{ '--c': f.colors[0] }} /><div className="tape t2" style={{ '--c': f.colors[0] }} /></>}
      {(f.kind === 'bunting' || f.kind === 'bulbs') && <><svg className="string" viewBox="0 0 1000 60" preserveAspectRatio="none"><path d="M0 4Q125 55 250 8T500 8 750 8 1000 4" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="2" /></svg>
        {items.map((i) => <span key={i} className="pennant" style={{ left: `${i * 7.2 + 2}%`, top: 12 + Math.abs(Math.sin((i * 7.2 + 2) / 25 * Math.PI)) * 22, color: col(i), animationDelay: `${-i * 0.3}s` }}>{f.kind === 'bulbs' ? <b className="bulb" /> : <Glyph name={f.glyph} size={24} color={col(i)} />}</span>)}</>}
      {f.kind === 'hang' && [3, 11, 20, 79, 88, 96].map((x, i) => <span key={x} className="hanger" style={{ left: `${x}%`, animationDelay: `${-i}s` }}><i style={{ height: 20 + rnd(i, 9) * 80 }} /><Glyph name={f.glyph} size={30 + rnd(i, 4) * 16} color={col(i)} /></span>)}
      {f.kind === 'vine' && ['l', 'r'].map((side) => <div key={side} className={`vine ${side}`}>{Array.from({ length: 16 }, (_, i) => <span key={i} style={{ top: `${i * 5}%`, left: Math.sin(i * 1.3) * 10 + rnd(i, 2) * 14, animationDelay: `${-i * 0.4}s` }}><Glyph name={i % 3 ? 'leaf' : f.glyph} size={20 + rnd(i, 6) * 22} color={i % 3 ? '#4f9a55' : col(i)} /></span>)}</div>)}
    </div>
  );
}
