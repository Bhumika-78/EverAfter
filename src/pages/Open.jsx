import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Reveal from '../components/Reveal';
import { readLetter } from '../lib/api';
import { blankLetter } from '../lib/options';

export default function Open() {
  const { id } = useParams();
  const [state, set] = useState({ loading: true });
  const [tries, setTries] = useState(0);
  useEffect(() => {
    let live = true;
    set({ loading: true });
    readLetter(id).then((r) => live && set({ letter: { ...blankLetter(), ...r.letter } })).catch((e) => live && set({ error: e }));
    return () => { live = false; };
  }, [id, tries]);
  if (state.letter) return <Reveal letter={state.letter} />;
  return (
    <div className="plain">
      {state.loading ? <><div className="spinner" /><p role="status">Fetching your letter…</p></> : (
        <>
          <h1>{state.error.status === 404 ? 'This letter isn’t here' : 'The letter didn’t arrive'}</h1>
          <p>{state.error.status === 404 ? 'The link may be mistyped, expired or deleted by the sender. Ask them for a fresh one.' : state.error.message}</p>
          <div className="actions">{state.error.status !== 404 && <button type="button" className="btn primary" onClick={() => setTries(tries + 1)}>Try again</button>}<Link className="btn" to="/">Go to homepage</Link></div>
        </>
      )}
    </div>
  );
}
