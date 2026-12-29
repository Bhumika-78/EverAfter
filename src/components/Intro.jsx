// Short, polished opening sequence: twilight sky, Everafter title, and two friends passing a glowing letter.
// Tap anywhere or "Skip" to enter immediately.
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSettings } from '../lib/settings';
import Glyph from './Glyph';
import Character from '../themes/characters';
import { rnd } from '../themes/Particles';

export const INTRO_MS = 4600;
let seen = false;

export default function Intro() {
  const { calm } = useSettings();
  const [show, setShow] = useState(!seen);
  const close = () => {
    seen = true;
    setShow(false);
  };

  useEffect(() => {
    if (!show) return undefined;
    const t = setTimeout(close, calm ? 1200 : INTRO_MS);
    const key = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', key);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', key);
    };
  }, [show, calm]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="intro no-burst"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: calm ? 0.15 : 0.6, ease: 'easeInOut' }}
          onClick={close}
        >
          <div className="intro-sky" aria-hidden="true">
            <div className="intro-aurora a1" />
            <div className="intro-aurora a2" />
            <div className="intro-moon" />
            {!calm &&
              Array.from({ length: 34 }, (_, i) => (
                <span
                  key={i}
                  className="glint"
                  style={{
                    left: `${rnd(i, 11) * 100}%`,
                    top: `${rnd(i, 12) * 82}%`,
                    animationDelay: `${rnd(i, 13) * 3}s`,
                    animationDuration: `${2.2 + rnd(i, 15) * 1.8}s`,
                  }}
                >
                  <Glyph
                    name={i % 3 ? 'sparkle' : 'star'}
                    size={8 + rnd(i, 14) * 12}
                    color={['#ffe6a8', '#fff', '#ffb8dc'][i % 3]}
                  />
                </span>
              ))}
          </div>

          <div className="intro-center">
            <motion.p
              className="intro-logo"
              aria-label="EVERAFTER"
              initial={calm ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              EVERAFTER
            </motion.p>
            <motion.p
              className="intro-tag"
              initial={calm ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              Every letter has a little magic.
            </motion.p>

            {!calm && (
              <div className="intro-duet" aria-hidden="true">
                <motion.div
                  className="intro-pal"
                  animate={{ y: [0, -10, 0, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Character id="kitty-0" />
                </motion.div>
                <div className="intro-pass-track">
                  <motion.div
                    className="home-pass-envelope"
                    initial={{ x: -56, y: 8, rotate: -14 }}
                    animate={{
                      x: [-56, 0, 56, 0, -56],
                      y: [8, -36, 8, -36, 8],
                      rotate: [-14, 4, 14, -4, -14],
                    }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <svg viewBox="0 0 44 30" width="42" height="28">
                      <rect x="1.5" y="1.5" width="41" height="27" rx="4" fill="#fff8ec" stroke="#e2b45d" strokeWidth="2" />
                      <path d="M2.5 3 L22 17 L41.5 3" fill="none" stroke="#cf9642" strokeWidth="1.8" strokeLinejoin="round" />
                      <circle cx="22" cy="17" r="4.6" fill="#e64564" />
                    </svg>
                  </motion.div>
                </div>
                <motion.div
                  className="intro-pal"
                  animate={{ y: [0, 0, -10, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Character id="barbie-0" />
                </motion.div>
              </div>
            )}
          </div>

          <button
            type="button"
            className="intro-skip"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
