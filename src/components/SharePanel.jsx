import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Trash2, Pencil, Eye } from 'lucide-react';

export default function SharePanel({ id, onEdit, onDelete }) {
  const productionOrigin = 'https://everafter-delta-nine.vercel.app';
  const url = `${productionOrigin}/l/${id}`;
  const [note, setNote] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setNote('Link copied');
    } catch {
      setNote('Select the link and copy it');
    }
  };
  return (
    <div className="share">
      <h2>Sealed and ready to send</h2>
      <input readOnly value={url} onFocus={(e) => e.target.select()} aria-label="Letter link" />
      <div className="actions">
        <button type="button" className="btn primary" onClick={copy}><Copy size={16} /> Copy link</button>
        <Link className="btn" to={`/l/${id}`} target="_blank"><Eye size={16} /> See what they see</Link>
        <button type="button" className="btn" onClick={onEdit}><Pencil size={16} /> Edit</button>
        <button type="button" className="btn" onClick={onDelete}><Trash2 size={16} /> Delete letter</button>
      </div>
      {note && <p className="note" role="status">{note}</p>}
    </div>
  );
}
