import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import World from '../themes/World';
import NavBar from '../components/NavBar';
import Intro from '../components/Intro';
import WorldTile from '../components/WorldTile';
import Envelope from '../components/Envelope';
import LetterPaper from '../components/LetterPaper';
import Character from '../themes/characters';
import { getTheme, THEMES } from '../themes';
import { blankLetter } from '../lib/options';
import { useSettings } from '../lib/settings';

const HOME = {
  id: 'home',
  scene: 'home',
  sky: ['#0f1029', '#251d52', '#4a2b63'],
  textOn: '#f8f3ea',
  accent: '#ffd06b',
  accent2: '#9fe0cf',
  particles: { type: 'sparkle', colors: ['#ffe39e', '#ffffff'], motion: 'twinkle', count: 20 },
};

const OCCASIONS = [
  ['New Year 2027', 'newyear'],
  ['Birthday', 'teddy'],
  ['Friendship', 'kitty'],
  ['Dreamy Note', 'barbie'],
  ['Thank You', 'roses'],
  ['Apology', 'sakura'],
  ['Good Luck', 'space'],
  ['Just Because', 'fairy'],
];

const EXAMPLES = [
  {
    themeId: 'ice',
    to: 'Elsa',
    from: 'Bhumika',
    title: 'For the calm in my life',
    message: 'Even when everything feels loud and busy, talking to you feels like quiet snowfall and a deep breath. I’m so lucky to know you.',
  },
  {
    themeId: 'roses',
    to: 'Mumma',
    from: 'Bhumika',
    title: 'Thank you for everything, Mumma',
    message: 'You turn ordinary days into the warmest memories, notice when I’m tired before I say a word, and always believe in me. I love you more than words can fit on one page.',
  },
  {
    themeId: 'barbie',
    to: 'Ananya',
    from: 'Bhumika',
    title: 'Here’s to sparkling brighter',
    message: 'Never dim your light for anyone. You bring kindness, laughter, and a little bit of pink magic everywhere you go.',
  },
];

function MiniLetterPass() {
  return (
    <motion.div
      className="home-pass-envelope"
      aria-hidden="true"
      initial={{ x: -62, y: 8, rotate: -14, scale: 0.9 }}
      animate={{
        x: [-62, 0, 62, 0, -62],
        y: [8, -42, 8, -42, 8],
        rotate: [-14, 4, 14, -4, -14],
        scale: [0.92, 1.08, 0.92, 1.08, 0.92],
      }}
      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 44 30" width="42" height="28">
        <rect x="1.5" y="1.5" width="41" height="27" rx="4" fill="#fff8ec" stroke="#e2b45d" strokeWidth="2" />
        <path d="M2.5 3 L22 17 L41.5 3" fill="none" stroke="#cf9642" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="22" cy="17" r="4.6" fill="#e64564" />
        <path d="M22 19.2 C20.4 17.8 19.6 16.9 19.6 16 A1.3 1.3 0 0 1 22 15.6 A1.3 1.3 0 0 1 24.4 16 C24.4 16.9 23.6 17.8 22 19.2Z" fill="#fff" />
      </svg>
    </motion.div>
  );
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const { calm } = useSettings();
  const demo = { ...blankLetter('kitty'), to: 'you', from: 'Bhumika', envPattern: 'heart' };

  return (
    <World theme={HOME} className="home">
      <Intro />
      <NavBar />

      <section className="hero">
        <div className="hero-copy">
          <h1>Every letter has a little magic.</h1>
          <p>Write a heartfelt note, pick a world, and send something unforgettable.</p>
          <div className="actions hero-actions">
            <Link to="/create" className="btn primary">Create your letter</Link>
            <Link to="/worlds" className="btn ghost">Explore worlds</Link>
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-relay" aria-label="Characters passing a letter">
            <motion.div
              className="relay-pal left"
              animate={calm ? undefined : { y: [0, -8, 0, 0, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', times: [0, 0.12, 0.28, 0.85, 1] }}
            >
              <Character id="kitty-0" />
            </motion.div>

            <div className="relay-track">
              {!calm ? (
                <MiniLetterPass />
              ) : (
                <div className="home-pass-envelope static" aria-hidden="true">
                  <svg viewBox="0 0 44 30" width="42" height="28">
                    <rect x="1.5" y="1.5" width="41" height="27" rx="4" fill="#fff8ec" stroke="#e2b45d" strokeWidth="2" />
                    <path d="M2.5 3 L22 17 L41.5 3" fill="none" stroke="#cf9642" strokeWidth="1.8" strokeLinejoin="round" />
                    <circle cx="22" cy="17" r="4.6" fill="#e64564" />
                  </svg>
                </div>
              )}
              <span className="relay-arc" aria-hidden="true" />
            </div>

            <motion.div
              className="relay-pal right"
              animate={calm ? undefined : { y: [0, 0, 0, -8, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', times: [0, 0.36, 0.5, 0.62, 1] }}
            >
              <Character id="wizard-0" />
            </motion.div>
          </div>

          <div className={`hero-env no-burst ${open ? 'lifted' : ''}`}>
            <AnimatePresence>
              {open && (
                <motion.div
                  className="peek-card"
                  initial={{ y: 36, opacity: 0, scale: 0.94 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 24, opacity: 0, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                >
                  <strong>Hello, you.</strong>
                </motion.div>
              )}
            </AnimatePresence>
            <Envelope
              letter={demo}
              theme={getTheme('kitty')}
              open={open}
              label={open ? 'Close sample letter' : 'Open sample letter'}
              onClick={() => setOpen(!open)}
            />
            <button
              type="button"
              className="env-hint"
              onClick={() => setOpen(!open)}
            >
              {open ? 'Tap to close letter' : 'Tap the envelope to open'}
            </button>
          </div>
        </div>
      </section>

      <section className="band home-section">
        <div className="section-head">
          <h2>Featured worlds</h2>
          <p>Hand-crafted scenes with living motion and characters to tap.</p>
        </div>
        <div className="showcase">
          {['barbie', 'ice', 'wizard', 'kitty', 'doom', 'hero'].map((id) => (
            <WorldTile key={id} theme={getTheme(id)} />
          ))}
        </div>
        <Link to="/worlds" className="btn ghost">See all {THEMES.length} worlds</Link>
      </section>

      <section className="band home-section tinted">
        <div className="section-head">
          <h2>Pick an occasion</h2>
          <p>Start with a matching theme and make it yours.</p>
        </div>
        <div className="occasions">
          {OCCASIONS.map(([name, id]) => {
            const t = getTheme(id);
            return (
              <Link
                key={name}
                to={`/create?world=${id}`}
                className="occasion-card"
                style={{ '--oc': t.sky[1], '--oa': t.accent }}
              >
                <span>{name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="band home-section">
        <div className="section-head">
          <h2>Sample letters</h2>
          <p>A few sweet notes from Bhumika to spark your own.</p>
        </div>
        <div className="examples">
          {EXAMPLES.map((e, i) => {
            const t = getTheme(e.themeId);
            return (
              <div key={e.themeId} className={`example e${i}`}>
                <LetterPaper letter={{ ...blankLetter(e.themeId), ...e, size: 19 }} theme={t} />
              </div>
            );
          })}
        </div>
        <Link to="/create" className="btn primary">Write your letter</Link>
      </section>
    </World>
  );
}
