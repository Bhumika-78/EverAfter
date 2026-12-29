// Each world's own weather and life. A layer is [motion, glyph, colours, count, size, seconds].
import { useMemo } from 'react';
import Glyph from '../components/Glyph';
import { rnd } from './Particles';

const L = (m, g, c, n = 8, s = 20, d = 10) => ({ m, g, c: c.split(' '), n, s, d });

export const AMBIENT = {
  ice: [L('fall', 'snowflake', '#fff #cdefff', 30, 15, 12), L('hover', 'crystal', '#bfeaff #e8fbff', 7, 30, 7), L('twinkle', 'sparkle', '#8fe3ff', 12, 14, 3), L('frost', '', '#bfeaff', 1)],
  wizard: [L('hover', 'candle', '#fff', 7, 34, 6), L('wander', 'ember', '#ffd66b', 20, 6, 9), L('twinkle', 'star', '#fff3c4', 18, 9, 4), L('flyby', 'owl', '#d9b48a', 1, 62, 17), L('spell', 'sparkle', '#7ff0c0 #ffd66b', 6, 22, 4)],
  kitty: [L('rise', 'heart', '#ff7fab #ffb3cc', 12, 20, 11), L('prints', 'paw', '#ff8fb8', 10, 26, 9), L('bounce', 'bow', '#ff6fa5 #8fe0cf', 6, 34, 2.6), L('ribbon', 'squiggle', '#ffd45c #ff9fc2', 5, 46, 13)],
  chatcat: [L('waverise', 'note', '#ffe066 #6ee7d8 #fff', 11, 26, 9), L('pop', 'bubbletalk', '#fff #ffd6e8', 5, 46, 6), L('rise', 'heart', '#ff8fb3', 6, 16, 12)],
  doom: [L('flow', '', '#35f0a0', 4, 0, 9), L('runes', 'rune', '#35f0a0 #ffd45c', 7, 34, 8), L('rise', 'ember', '#35f0a0 #a8ffd6', 22, 8, 7), L('flash', '', '#b8ffe0', 1, 0, 9), L('glow', '', '#35f0a0', 2, 0, 5)],
  fairy: [L('flutter', 'butterfly', '#ffd1f0 #c9a6ff #9be8ff', 6, 30, 14), L('tumble', 'petal', '#ffc2dd #fff', 14, 15, 13), L('wander', 'firefly', '#fff3a0', 14, 14, 8), L('sway', 'flower', '#ffd1f0 #fff3a0', 9, 38, 4)],
  forest: [L('sway', 'leaf', '#5fa85a #2f7d46', 10, 46, 6), L('tumble', 'leaf', '#8fce6a', 6, 18, 15), L('wander', 'firefly', '#e9ff8a', 16, 14, 9), L('driftup', 'ember', '#f4ffd0', 26, 4, 18), L('mist', '', '#cfeed8', 1, 0, 22)],
  glam: [L('glitter', 'sparkle', '#fff #fff1a8 #ff9fd0', 40, 11, 2), L('ribbon', 'squiggle', '#fff #fff1a8', 6, 60, 11), L('spinpop', 'star', '#fff1a8', 8, 24, 5), L('shimmer', '', '#fff', 1, 0, 6)],
  princess: [L('spell', 'sparkle', '#ffe29a #fff', 14, 18, 5), L('flutter', 'butterfly', '#ffd6ef #fff', 4, 24, 18), L('hover', 'crown', '#ffe29a', 3, 26, 8), L('tumble', 'petal', '#ffd0de', 8, 13, 16)],
  anime: [L('gust', 'petal', '#ffc2d4 #fff', 22, 15, 5), L('flyby', 'paperplane', '#fff', 2, 40, 12), L('driftx', 'cloud', '#fff', 3, 130, 40)],
  idol: [L('spots', '', '#7df3ff #ff7d8f #ffe45e', 3, 0, 6), L('waverise', 'note', '#7df3ff #ffe45e #ff9fd0', 14, 26, 6), L('beat', 'heart', '#ff7d8f', 8, 24, 1.2), L('fall', 'confetti', '#7df3ff #ff7d8f #ffe45e', 18, 10, 6)],
  hero: [L('dash', '', '#ffd23f #6fe3ff', 9, 0, 2.4), L('pop', 'bolt', '#ffd23f', 5, 34, 4), L('rise', 'spark', '#ff8a6b', 10, 12, 5), L('spots', '', '#fff3a0', 1, 0, 8)],
  galaxy: [L('spin', 'planet', '#ffb38a #8fd9ff #c9a6ff', 3, 60, 30), L('twinkle', 'star', '#fff #b7a6ff', 34, 9, 3), L('shoot', '', '#fff', 3, 0, 7), L('nebula', '', '#d86fd0 #6fa0ff', 2, 0, 24)],
  vampire: [L('tumble', 'petal', '#7a0f26 #3d0614', 14, 18, 14), L('flicker', 'candle', '#fff', 6, 34, 1.7), L('mist', '', '#c8a0b0', 2, 0, 26), L('flyby', 'bat', '#14040a', 3, 34, 9), L('glow', '', '#ffd6e0', 1, 0, 7)],
  academia: [L('window', 'rain', '#cfe0ee', 20, 30, 3), L('driftup', 'ember', '#e8c88a', 18, 4, 20), L('tumble', 'page', '#f3e6c4', 6, 26, 16), L('glow', '', '#ffd98a', 1, 0, 5)],
  sakura: [L('tumble', 'petal', '#ff9dbb #ffc8da #fff', 30, 17, 10), L('sway', 'flower', '#ff9dbb #ffd0de', 10, 36, 5), L('wander', 'ember', '#ffd0e0', 10, 6, 12)],
  royal: [L('shimmer', '', '#f5d06f', 1, 0, 8), L('twinkle', 'sparkle', '#f5d06f #fff', 16, 16, 4), L('spin', 'crown', '#f5d06f', 3, 30, 14), L('sway', 'ribbon', '#c2185b #f5d06f', 5, 56, 7)],
  paris: [L('waverise', 'note', '#fff2d8', 6, 20, 14), L('tumble', 'leaf', '#c9783d #a63d40', 9, 18, 15), L('flyby', 'bird', '#4a3a55', 3, 30, 15), L('glow', '', '#ffd99a', 2, 0, 4)],
  ocean: [L('rise', 'bubble', '#e6fbff', 22, 18, 9), L('rays', '', '#eaffff', 4, 0, 9), L('flyby', 'fishy', '#ffab4a #ff7d8f', 4, 36, 16), L('driftup', 'ember', '#bff5ff', 20, 4, 22), L('sway', 'weed', '#1f9d6b', 6, 70, 5)],
  space: [L('stream', 'ember', '#fff', 30, 4, 4), L('spin', 'planet', '#ff9a6b #8fd9ff', 2, 54, 40), L('shoot', '', '#aef', 2, 0, 9), L('flyby', 'rocket', '#eef3fa', 1, 52, 14)],
  retro: [L('spinpop', 'triangle', '#3df5e0 #ff4fa3', 8, 28, 7), L('bounce', 'square', '#ffe45e #7a3cf0', 6, 22, 1.8), L('spin', 'squiggle', '#3df5e0 #ffe45e', 5, 40, 9), L('glitter', 'star', '#fff #ffe45e', 14, 14, 1.6), L('scan', '', '#3df5e0', 1, 0, 6)],
  yesterday: [L('grain', '', '#fff2d0', 1, 0, 1), L('tumble', 'envelope', '#f3e3c0', 5, 30, 17), L('waverise', 'note', '#4a2f1f', 6, 24, 11), L('driftup', 'ember', '#ffe9bd', 16, 4, 18)],
  christmas: [L('fall', 'snowflake', '#fff', 24, 14, 14), L('lights', 'ember', '#ff5a5f #ffd166 #7ee08a #8fd9ff', 26, 14, 2), L('hover', 'snowflake', '#dff6ff', 5, 30, 8), L('glow', '', '#ffd166', 2, 0, 3)],
  newyear: [L('boom', 'firework', '#ffd66b #ff8ac2 #8fe3ff', 7, 100, 3.2), L('fall', 'confetti', '#ffd66b #f7e7a8 #fff', 28, 10, 8), L('glitter', 'sparkle', '#fff #ffd66b', 20, 12, 2)],
  teddy: [L('driftx', 'cloud', '#fff', 4, 110, 46), L('bounce', 'star', '#f2b84a #e89a9a', 8, 24, 3.4), L('rise', 'heart', '#e89a9a #d99a5b', 9, 18, 15)],
  cloud: [L('driftx', 'cloud', '#fff', 6, 140, 34), L('hover', 'feather', '#fff #cdb6ff', 6, 26, 9), L('twinkle', 'sparkle', '#ffe08a', 12, 16, 4), L('flyby', 'bird', '#7b8fe0', 2, 28, 20)],
  midnight: [L('wander', 'firefly', '#ffc7d9 #ffe6a8', 12, 12, 11), L('rise', 'heart', '#ff9ebb', 6, 15, 18), L('shoot', '', '#ffe9c4', 1, 0, 11), L('glow', '', '#ffe9c4', 1, 0, 8)],
  roses: [L('tumble', 'petal', '#d93652 #f27a8a', 16, 20, 14), L('sway', 'rose', '#c2263f #f2768a', 8, 46, 6), L('flutter', 'butterfly', '#fff #ffd45c', 4, 24, 17)],
  cyber: [L('matrix', 'rain', '#00f0d0 #ff2bd6', 24, 34, 1.6), L('glitch', '', '#ff2bd6 #00f0d0', 4, 0, 4), L('scan', '', '#00f0d0', 1, 0, 5), L('spin', 'hexagon', '#00f0d0', 4, 36, 12)],
  detective: [L('window', 'rain', '#aab6c2', 14, 30, 2.4), L('mist', '', '#c9d0cf', 2, 0, 24), L('prints', 'paw', '#f0c36a', 8, 22, 12), L('spots', '', '#f0e2b0', 1, 0, 10)],
  dino: [L('tumble', 'leaf', '#3f8f46 #7ab648', 10, 24, 11), L('sway', 'fern', '#2f7d46', 7, 80, 5), L('driftup', 'ember', '#ff8a3d', 14, 6, 9), L('prints', 'dinoprint', '#8a5a33', 8, 34, 10), L('flutter', 'butterfly', '#ffd45c', 2, 26, 15)],
  mermaid: [L('rise', 'bubble', '#e6fffb #ffd9f2', 14, 20, 11), L('caustic', '', '#bffff2', 2, 0, 9), L('sway', 'weed', '#2fbf9a', 8, 74, 4.5), L('wander', 'firefly', '#9be8d8', 14, 12, 9)],
  coffee: [L('window', 'rain', '#dbe9f5', 26, 34, 2.8), L('steam', 'steam', '#fff', 7, 54, 5), L('glow', '', '#ffca7a', 2, 0, 6), L('driftup', 'ember', '#ffe2b0', 8, 4, 20)],
  barbie: [L('glitter', 'sparkle', '#fff #fff0b8 #ffd0e6', 28, 12, 2.6), L('tumble', 'petal', '#ffb8da #ffe0ef #fff', 14, 15, 13), L('shimmer', '', '#fff4d6', 1, 0, 7)],
};
const NY = {
  winter: [L('fall', 'snowflake', '#fff', 30, 15, 11), ...AMBIENT.newyear.slice(0, 1)],
  cosmic: [...AMBIENT.galaxy.slice(1, 3), AMBIENT.newyear[0]],
  pink: [L('rise', 'heart', '#fff #ffd1e3', 18, 20, 9), AMBIENT.newyear[0], AMBIENT.newyear[2]],
  vintage: [L('tumble', 'confetti', '#f3dca6 #a5563a #5e7a66', 22, 11, 14), L('grain', '', '#f3dca6', 1, 0, 1)],
  fireworks: [L('boom', 'firework', '#ff8a5c #6fe3ff #ffd66b #ff8ac2', 14, 130, 2.6), L('rise', 'spark', '#ffd66b', 14, 12, 4)],
};

const TOP_ZERO = ['fall', 'tumble', 'gust', 'rise', 'waverise', 'driftup', 'matrix'];
const EDGE = ['sway', 'steam'];

export default function Ambient({ theme, dense = 1 }) {
  const layers = (theme.id === 'newyear' && NY[theme.variant]) || AMBIENT[theme.id];
  const items = useMemo(() => {
    const small = typeof window !== 'undefined' && window.innerWidth < 640 ? 0.55 : 1;
    return (layers || []).flatMap((l, k) => Array.from({ length: Math.max(1, Math.round(l.n * dense * small)) }, (_, i) => {
      const r = (j) => rnd(i + k * 53, j);
      const d = (l.d || 8) * (0.75 + r(3) * 0.6);
      const style = { animationDuration: `${d}s`, animationDelay: `${-r(5) * d}s`, color: l.c[i % l.c.length] };
      if (EDGE.includes(l.m)) { style.left = `${l.m === 'steam' ? 4 + r(1) * 92 : (i % 2 ? 94 - r(1) * 8 : r(1) * 8)}%`; style.bottom = `${r(2) * 22 - 4}%`; }
      else { style.left = `${r(1) * 100}%`; style.top = TOP_ZERO.includes(l.m) ? 0 : `${r(2) * (l.m === 'boom' ? 55 : 92)}%`; }
      if (l.m === 'flyby') { style.left = 0; style.top = `${8 + r(2) * 55}%`; style.animationDelay = `${i * (d / l.n) + 1}s`; }
      return { key: `${k}-${i}`, m: l.m, g: l.g, size: l.s * (0.65 + r(4) * 0.7), style };
    }));
  }, [layers, dense]);
  return <div className="ambient" aria-hidden="true">{items.map((p) => <span key={p.key} className={`am am-${p.m}`} style={p.style}>{p.g && <Glyph name={p.g} size={p.size} />}</span>)}</div>;
}
