import { useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Home from './pages/Home';
import Worlds from './pages/Worlds';
import Studio from './pages/Studio';
import Open from './pages/Open';

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <motion.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/worlds" element={<Worlds />} />
        <Route path="/create" element={<Studio />} />
        <Route path="/l/:id" element={<Open />} />
        <Route path="*" element={<div className="plain"><h1>Lost in the post</h1><p>There’s no page at this address.</p><Link className="btn primary" to="/">Go to homepage</Link></div>} />
      </Routes>
    </motion.div>
  );
}
