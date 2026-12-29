import { useState } from 'react';
import { Link } from 'react-router-dom';
import Scene from '../themes/scenes';
import Ambient from '../themes/Ambient';
import { useSettings } from '../lib/settings';
import Character from '../themes/characters';

export default function WorldTile({ theme, big }) {
  const [on, setOn] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const { calm } = useSettings();
  const useBackdropImg = theme.backdropImage && !imgFailed;
  return (
    <Link to={`/create?world=${theme.id}`} className={`tile ${big ? 'big' : ''}`} style={{ background: `linear-gradient(${theme.sky[0]}, ${theme.sky[1]} 55%, ${theme.sky[2]})` }}
      onPointerEnter={() => setOn(true)} onPointerLeave={() => setOn(false)} onFocus={() => setOn(true)} onBlur={() => setOn(false)}>
      {useBackdropImg ? (
        <img
          src={theme.backdropImage}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="tile-backdrop-img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <Scene id={theme.scene} />
      )}
      {on && !calm && <Ambient theme={theme} dense={0.4} />}
      <span className="tile-char" inert><Character id={`${theme.id}-0`} /></span>
      <span className="tile-label"><strong style={{ fontFamily: theme.titleFont }}>{theme.name}</strong><em>{theme.tagline}</em></span>
    </Link>
  );
}
