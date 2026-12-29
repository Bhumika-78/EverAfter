import { useState } from 'react';
import World from '../themes/World';
import NavBar from '../components/NavBar';
import WorldTile from '../components/WorldTile';
import { THEMES, CATEGORIES } from '../themes';

const BG = { id: 'gallery', scene: 'galaxy', sky: ['#120d30', '#2d1f5c', '#5a2f6e'], textOn: '#fff6e3', accent: '#ffcf6b', particles: { type: 'sparkle', colors: ['#ffcf6b', '#fff'], motion: 'twinkle', count: 20 } };

export default function Worlds() {
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const list = THEMES.filter((t) => (cat === 'All' || t.category === cat) && `${t.name} ${t.tagline}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <World theme={BG}>
      <NavBar />
      <main className="band">
        <h1>Choose a world</h1>
        <div className="filters no-burst">
          {['All', ...CATEGORIES].map((c) => <button key={c} type="button" className={`chip ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
          <input type="search" placeholder="Search worlds" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search worlds" />
        </div>
        {list.length ? <div className="gallery">{list.map((t, i) => <WorldTile key={t.id} theme={t} big={i % 7 === 0} />)}</div> : <p>No world matches “{q}”. Try “snow”, “moon” or “garden”.</p>}
      </main>
    </World>
  );
}
