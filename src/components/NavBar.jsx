import { Link, NavLink } from 'react-router-dom';
import SoundControls from './SoundControls';
import { FolderGit2 } from 'lucide-react';
import { GITHUB_URL } from '../lib/config';
export default function NavBar() {
  return (
    <header className="nav no-burst">
      <Link to="/" className="brand">Everafter</Link>
      <nav aria-label="Primary">
        <NavLink to="/worlds">Worlds</NavLink>
        <NavLink to="/create">Write</NavLink>
      </nav>
      <div className="nav-right">
        <SoundControls />
        <a className="icon-btn github" href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="Peek at the project on GitHub (opens in a new tab)" data-tip="Peek at the project"><FolderGit2 size={18} strokeWidth={2.8} /></a>
      </div>
    </header>
  );
}
