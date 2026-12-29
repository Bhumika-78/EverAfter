import { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';

const Ctx = createContext(null);
const load = () => { try { return JSON.parse(localStorage.getItem('ea-settings')) || {}; } catch { return {}; } };
const query = () => window.matchMedia?.('(prefers-reduced-motion: reduce)');

export function SettingsProvider({ children }) {
  // motion: null follows the device preference; 'on' or 'off' is the visitor's own choice.
  const [s, set] = useState(() => ({ motion: null, hideChars: false, ...load() }));
  const [device, setDevice] = useState(() => !!query()?.matches);
  const [letterCalm, setLetterCalm] = useState(false); // the sender chose a still letter
  useEffect(() => { const q = query(); const f = (e) => setDevice(e.matches); q?.addEventListener('change', f); return () => q?.removeEventListener('change', f); }, []);
  useEffect(() => {
    try { localStorage.setItem('ea-settings', JSON.stringify(s)); } catch { /* private mode */ }
  }, [s]);
  const calm = s.motion ? s.motion === 'off' : device || letterCalm;
  const update = (patch) => set((v) => ({ ...v, ...patch }));
  return <Ctx.Provider value={{ ...s, calm, update, setLetterCalm }}><MotionConfig reducedMotion={calm ? 'always' : 'never'}>{children}</MotionConfig></Ctx.Provider>;
}
export const useSettings = () => useContext(Ctx);
