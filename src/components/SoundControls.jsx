import { Sparkles, Pause } from 'lucide-react';
import { useSettings } from '../lib/settings';

export default function SoundControls() {
  const s = useSettings();
  return (
    <div className="controls no-burst">
      <button
        type="button"
        className={`icon-btn motion ${s.calm ? '' : 'on'}`}
        onClick={() => s.update({ motion: s.calm ? 'on' : 'off' })}
        aria-pressed={!s.calm}
        aria-label={s.calm ? 'Turn motion on' : 'Turn motion off'}
        title={s.calm ? 'Motion off' : 'Motion on'}
      >
        {s.calm ? <Pause size={18} /> : <Sparkles size={18} />}
      </button>
    </div>
  );
}
