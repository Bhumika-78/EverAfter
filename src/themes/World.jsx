// The theme engine's stage: sky, scene, weather, characters. Every page renders inside one.
import { useState, useCallback } from 'react';
import Scene from './scenes';
import Ambient from './Ambient';
import Particles from './Particles';
import Character, { castFor, getPal } from './characters';
import Frame from './Frame';
import Glyph from '../components/Glyph';
import { useSettings } from '../lib/settings';
import { sfx } from '../lib/audio';

const MOVE = { kitty: 'hop', barbie: 'hop', teddy: 'squish', ocean: 'float', mermaid: 'float', galaxy: 'float', space: 'float', cloud: 'float', idol: 'dance', chatcat: 'dance', glam: 'dance', retro: 'dance', ice: 'glide', doom: 'loom', vampire: 'loom', dino: 'stomp', hero: 'hop' };
const DYNAMIC_WORLDS = new Set(['ice', 'wizard', 'barbie', 'doom', 'hero', 'newyear', 'christmas', 'fairy']);

export default function World({ theme, children, showCharacter = true, charPos = 'sides', say, className = '', compact = false, buddy }) {
  const { calm } = useSettings();
  const [bursts, setBursts] = useState([]);
  const [imgFailed, setImgFailed] = useState(false);
  const burst = useCallback((e) => {
    const id = Date.now() + Math.random();
    const x = e.clientX, y = e.clientY;
    setBursts((b) => [...b.slice(-4), { id, x, y }]);
    setTimeout(() => setBursts((b) => b.filter((k) => k.id !== id)), 900);
  }, []);
  const onPointer = (e) => { if (!calm && !e.target.closest('button,a,input,textarea,select,label,.no-burst')) { burst(e); sfx('sparkle'); } };
  const cast = castFor(theme.id);
  const main = getPal(buddy) ? buddy : cast[0]?.id;
  const friend = cast.find((p) => p.id !== main)?.id;
  const chars = showCharacter && main;
  const vars = theme.sky ? { background: `linear-gradient(180deg, ${theme.sky[0]}, ${theme.sky[1]} 55%, ${theme.sky[2]})`, color: theme.textOn, '--accent': theme.accent, '--accent2': theme.accent2 } : {};
  const mainSide = charPos === 'left' ? 'left' : 'right';
  const useBackdropImg = theme.backdropImage && !imgFailed;
  // The scene leans gently towards the pointer, giving each world some depth.
  const lean = (e) => { if (!calm) { e.currentTarget.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3)); e.currentTarget.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3)); } };
  return (
    <div className={`world move-${MOVE[theme.id] || 'bob'} ${calm ? 'calm' : ''} ${className}`} style={vars} data-theme={theme.id} onPointerDown={onPointer} onPointerMove={lean}>
      <div className="backdrop">
        {useBackdropImg ? (
          <img
            src={theme.backdropImage}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="backdrop-img"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <Scene id={theme.scene} />
        )}
        {!calm && (theme.id === 'home' ? <Particles config={theme.particles} /> : DYNAMIC_WORLDS.has(theme.id) ? <Ambient theme={theme} /> : null)}
      </div>
      <Frame id={theme.id} />
      <div className="world-content">{children}</div>
      {chars && (
        <div className={`cast ${compact ? 'compact' : ''}`}>
          <div className={`actor ${mainSide}`}><Character id={main} say={say} showLabel onPoke={() => sfx('character')} /></div>
          {friend && charPos === 'sides' && <div className="actor left second"><Character id={friend} showLabel onPoke={() => sfx('character')} /></div>}
        </div>
      )}
      {bursts.map((b) => (
        <div key={b.id} className="burst-fx" style={{ left: b.x, top: b.y }} aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} style={{ '--a': `${i * 60}deg` }}><Glyph name={theme.particles.type === 'rain' ? 'sparkle' : theme.particles.type} size={18} color={theme.accent} /></span>)}
        </div>
      ))}
    </div>
  );
}
