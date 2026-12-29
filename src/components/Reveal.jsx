// The recipient's sequence: arrive -> (courier) -> envelope opens -> letter unfolds -> words write out -> finale.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RotateCcw, X } from 'lucide-react';
import World from '../themes/World';
import Character, { castFor, getPal } from '../themes/characters';
import Ceremony from '../themes/Ceremony';
import Particles from '../themes/Particles';
import Envelope from './Envelope';
import LetterPaper from './LetterPaper';
import SoundControls from './SoundControls';
import Glyph from './Glyph';
import { getTheme } from '../themes';
import { useSettings } from '../lib/settings';
import { playMusic, stopMusic, sfx } from '../lib/audio';

const FINALE = {
  frost: { type: 'snowflake', colors: ['#fff', '#bdefff'], motion: 'fall', count: 40 },
  hearts: { type: 'heart', colors: ['#ff6fa5', '#ffc4da'], motion: 'rise', count: 30 },
  petals: { type: 'petal', colors: ['#ff9dbb', '#ffd0de', '#fff'], motion: 'drift', count: 36 },
  owl: { type: 'sparkle', colors: ['#ffd66b', '#fff'], motion: 'twinkle', count: 45 },
  fireworks: { type: 'confetti', colors: ['#ffd66b', '#ff8ac2', '#8fe3ff', '#fff'], motion: 'fall', count: 60 },
  classified: { type: 'spark', colors: ['#39e6d0', '#ffd66b'], motion: 'rise', count: 25 },
  rise: { type: 'sparkle', colors: ['#fff', '#ffd66b'], motion: 'twinkle', count: 30 },
};

function Fireworks() {
  useEffect(() => { const ts = [0, 700, 1500, 2600].map((t) => setTimeout(() => sfx('firework'), t)); return () => ts.forEach(clearTimeout); }, []);
  return <div className="fireworks" aria-hidden="true">{[[18, 22], [80, 18], [50, 10], [30, 55], [72, 48]].map(([x, y], i) => <span key={i} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.45}s` }}><Glyph name="firework" size={160} color={['#ffd66b', '#ff8ac2', '#8fe3ff'][i % 3]} /></span>)}</div>;
}

// Before midnight on 31 December 2026 the New Year world shows a countdown (recipient's local time).
function Countdown() {
  const target = new Date(2027, 0, 1).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  const left = Math.max(0, target - now);
  if (!left) return <p className="countdown done">It’s 2027!</p>;
  const parts = [['days', left / 864e5], ['hours', (left / 36e5) % 24], ['min', (left / 6e4) % 60], ['sec', (left / 1e3) % 60]];
  return <div className="countdown" role="timer" aria-label="Countdown to 2027">{parts.map(([l, v]) => <span key={l}><b>{String(Math.floor(v)).padStart(2, '0')}</b>{l}</span>)}</div>;
}

export default function Reveal({ letter, preview, onClose }) {
  const theme = getTheme(letter.themeId, letter.variant);
  const { calm, setLetterCalm } = useSettings();
  useEffect(() => { setLetterCalm(letter.motion === 'off'); return () => setLetterCalm(false); }, [letter.motion]); // eslint-disable-line
  const [step, setStep] = useState('portal'); // portal | ritual | sealed | opening | letter
  const [typed, setTyped] = useState(0);
  const timers = useRef([]);
  const chars = [...(letter.message || '')];
  const done = typed >= chars.length;
  const music = letter.music === 'theme' ? theme.music : letter.music;
  const fx = (n) => letter.sfx && sfx(n);
  const later = (f, ms) => timers.current.push(setTimeout(f, ms));
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => { window.scrollTo(0, 0); return () => { clear(); stopMusic(); }; }, []);

  const buddy = getPal(letter.buddy) ? letter.buddy : castFor(theme.id)[0].id;
  useEffect(() => { if (step !== 'portal') return undefined; const t = setTimeout(() => setStep('ritual'), calm ? 100 : 2200); return () => clearTimeout(t); }, [step, calm]);
  const open = () => {
    if (step !== 'sealed') return;
    setStep('opening'); fx('seal'); playMusic(music);
    later(() => fx('open'), 350);
    later(() => { setStep('letter'); fx('unfold'); }, calm ? 300 : 1900);
  };
  const replay = () => { clear(); stopMusic(); setTyped(0); setStep('portal'); window.scrollTo(0, 0); };
  useEffect(() => {
    if (step !== 'letter') return undefined;
    if (calm) { setTyped(chars.length); return undefined; }
    const per = Math.max(1, Math.ceil(chars.length / 220));
    const t = setInterval(() => setTyped((n) => { if (n >= chars.length) { clearInterval(t); return n; } return n + per; }), 35);
    return () => clearInterval(t);
  }, [step, calm]); // eslint-disable-line
  useEffect(() => { if (step === 'letter' && done) fx('sparkle'); }, [done, step]); // eslint-disable-line

  return (
    <World theme={theme} showCharacter={false} className={`reveal step-${step}`}>
      {step === 'portal' && !calm && <div className="portal" style={{ '--a': theme.sky[0], '--b': theme.sky[1], '--c': theme.accent }} onClick={() => setStep('ritual')}><div><Glyph name={theme.stamp} size={90} color={theme.accent} /><h2 style={{ fontFamily: theme.titleFont }}>{theme.name}</h2><p>A door is opening…</p></div></div>}
      <header className="nav no-burst">
        {preview ? <button type="button" className="btn small" onClick={onClose}><X size={16} /> Back to editing</button> : <Link to="/" className="brand">Everafter</Link>}
        <SoundControls onToggle={(on) => { if (on && (step === 'opening' || step === 'letter')) playMusic(music); }} />
      </header>
      {!calm && step === 'letter' && <div className="finale"><Particles config={FINALE[theme.reveal] || FINALE.rise} dense={0.8} />{theme.reveal === 'fireworks' && <Fireworks />}</div>}
      <main className="reveal-main">
        {theme.id === 'newyear' && <Countdown />}
        {step !== 'letter' ? (
          <div className="arrive">
            <h1 style={{ fontFamily: theme.titleFont }}>Someone has sent you a little surprise.</h1>
            {(letter.from || letter.to) && <p className="from">{letter.from && <>From <strong>{letter.from}</strong></>}{letter.to && <>{letter.from ? ' to ' : 'For '}<strong>{letter.to}</strong></>}</p>}
            <div className="stage-row">
              {letter.showCharacter && <motion.div className="host" initial={{ x: -140, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: calm ? 0 : 2.3, type: 'spring' }}><Character id={buddy} showLabel onPoke={() => sfx('character')} /></motion.div>}
              {step === 'ritual' || step === 'portal' ? <Ceremony key={step} theme={theme} onDone={() => setStep('sealed')} /> : (
                <motion.div className="emerge" initial={{ scale: 0.1, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 90 }}>
                  <div className="rays-burst" style={{ '--c': theme.accent }} />
                  <Envelope letter={letter} theme={theme} open={step === 'opening'} onClick={open} />
                  <button type="button" className="btn primary" onClick={open}>Open your letter</button>
                </motion.div>)}
            </div>
          </div>
        ) : (
          <>
            {letter.showCharacter && <div className="buddy-spot no-burst"><Character id={buddy} showLabel onPoke={() => sfx('character')} /></div>}
            <motion.div className={`unfold ${theme.reveal}`} initial={{ rotateX: -75, scaleY: 0.3, opacity: 0, y: 80 }} animate={{ rotateX: 0, scaleY: 1, opacity: 1, y: 0 }} transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}>
              {theme.reveal === 'classified' && <span className="classified-stamp">Decrypted</span>}
              <LetterPaper letter={letter} theme={theme}>
                {/* Untyped text stays in the layout so the paper does not grow while writing. */}
                <p className="body" aria-label={letter.message}>{chars.slice(0, typed).join('')}<span className="unwritten" aria-hidden="true">{chars.slice(typed).join('')}</span></p>
              </LetterPaper>
            </motion.div>
            <div className="actions no-burst">
              <button type="button" className="btn" onClick={replay}><RotateCcw size={16} /> Replay</button>
              {!preview && <Link to={`/create?world=${theme.id}`} className="btn primary">Create your own letter</Link>}
            </div>
          </>
        )}
      </main>
    </World>
  );
}
