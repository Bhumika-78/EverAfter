import { motion } from 'framer-motion';
import Glyph from './Glyph';
import { Stamp, sealColor } from './LetterPaper';

const WORLD_COVER = {
  barbie: {
    base: 'quilted',
    accent: '#fff4c4',
    edge: '#ffd0e8',
    detail: 'bow-band',
  },
  kitty: { base: 'gingham', accent: '#ffffff', edge: '#ff8fbb', detail: 'scallop-bow' },
  ice: { base: 'crystal', accent: '#e8fbff', edge: '#7fd7ff', detail: 'frost-lace' },
  wizard: { base: 'parchment', accent: '#e8c16a', edge: '#7a2238', detail: 'scroll-ribbon' },
  doom: { base: 'armor', accent: '#35f0a0', edge: '#0a1c17', detail: 'rivets' },
  hero: { base: 'halftone', accent: '#ffd23f', edge: '#d7263d', detail: 'bolt-sash' },
  christmas: { base: 'candy', accent: '#ffd166', edge: '#2e7d4f', detail: 'gift-ribbon' },
  newyear: { base: 'deco', accent: '#ffd66b', edge: '#6d50c7', detail: 'sunburst' },
  detective: { base: 'dossier', accent: '#8b1e1e', edge: '#5e4326', detail: 'string-tie' },
  vampire: { base: 'velvet', accent: '#ff5470', edge: '#c0c8d4', detail: 'gothic-corners' },
  paris: { base: 'airmail', accent: '#a63d40', edge: '#32527b', detail: 'postmark' },
  academia: { base: 'kraft', accent: '#d9b36c', edge: '#4d2c1b', detail: 'corner-brackets' },
  sakura: { base: 'blossom', accent: '#ffffff', edge: '#e65c8a', detail: 'botanical-corners' },
  roses: { base: 'lace', accent: '#fff5f2', edge: '#c2263f', detail: 'botanical-corners' },
  fairy: { base: 'lace', accent: '#fff3b8', edge: '#9b5de5', detail: 'vine-corners' },
  princess: { base: 'quilted', accent: '#ffe29a', edge: '#d9a441', detail: 'filigree' },
  galaxy: { base: 'starfield', accent: '#e4dcff', edge: '#7df3ff', detail: 'orbit' },
  space: { base: 'alloy', accent: '#6fe3ff', edge: '#d9663b', detail: 'orbit' },
  cyber: { base: 'circuit', accent: '#00f0d0', edge: '#ff2bd6', detail: 'circuit-frame' },
  retro: { base: 'memphis', accent: '#ffe45e', edge: '#ff4fa3', detail: 'stripe-band' },
  ocean: { base: 'waves', accent: '#e6ffff', edge: '#ffd68a', detail: 'rope-frame' },
  teddy: { base: 'stitched', accent: '#fff3dc', edge: '#8f5228', detail: 'patch-stitch' },
  dino: { base: 'kraft', accent: '#b9e07a', edge: '#2f7d46', detail: 'patch-stitch' },
  coffee: { base: 'twill', accent: '#ffdfb0', edge: '#6d3c22', detail: 'cafe-band' },
  idol: { base: 'prism', accent: '#7df3ff', edge: '#ffdf6b', detail: 'sunburst' },
  chatcat: { base: 'confetti', accent: '#ffe066', edge: '#6ee7d8', detail: 'stripe-band' },
  anime: { base: 'postcard', accent: '#ff5d73', edge: '#5fb0ff', detail: 'postmark' },
};

function CoverArt({ kind, accent, edge, seal, stampText }) {
  if (!kind) return null;
  switch (kind) {
    case 'bow-band':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="10" y="10" width="290" height="180" rx="12" fill="none" stroke={accent} strokeWidth="2.5" strokeDasharray="3 7" strokeLinecap="round" opacity="0.9" />
          <rect x="0" y="108" width="310" height="16" fill={accent} opacity="0.42" />
          <line x1="0" y1="108" x2="310" y2="108" stroke={edge} strokeWidth="1.5" opacity="0.8" />
          <line x1="0" y1="124" x2="310" y2="124" stroke={edge} strokeWidth="1.5" opacity="0.8" />
          <g transform="translate(155 116)">
            <path d="M-4 0 C-24 -26 -54 -14 -44 6 C-36 18 -14 10 -4 0 Z" fill={seal} stroke={accent} strokeWidth="2" />
            <path d="M4 0 C24 -26 54 -14 44 6 C36 18 14 10 4 0 Z" fill={seal} stroke={accent} strokeWidth="2" />
            <path d="M-6 6 L-22 36 L-10 31 L-2 10 Z" fill={seal} opacity="0.9" />
            <path d="M6 6 L22 36 L10 31 L2 10 Z" fill={seal} opacity="0.9" />
          </g>
        </svg>
      );
    case 'scallop-bow':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M12 12 H298 V188 H12 Z" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="10 8" strokeLinecap="round" opacity="0.88" />
          <path d="M0 162 Q15 150 31 162 T62 162 T93 162 T124 162 T155 162 T186 162 T217 162 T248 162 T279 162 T310 162 V200 H0 Z" fill={accent} opacity="0.45" />
          <g transform="translate(52 138) rotate(-14)">
            <ellipse cx="-14" cy="0" rx="14" ry="9" fill={edge} stroke="#fff" strokeWidth="2" />
            <ellipse cx="14" cy="0" rx="14" ry="9" fill={edge} stroke="#fff" strokeWidth="2" />
            <circle cx="0" cy="0" r="6" fill={seal} stroke="#fff" strokeWidth="1.5" />
          </g>
        </svg>
      );
    case 'frost-lace':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="10" y="10" width="290" height="180" rx="14" fill="none" stroke={accent} strokeWidth="2" opacity="0.9" />
          <path d="M10 42 L42 10 M268 10 L300 42 M10 158 L42 190 M268 190 L300 158" stroke={accent} strokeWidth="2.5" opacity="0.9" />
          <path d="M18 18 L52 18 L18 52 Z M292 18 L258 18 L292 52 Z M18 182 L52 182 L18 148 Z M292 182 L258 182 L292 148 Z" fill={accent} opacity="0.34" />
          <circle cx="155" cy="116" r="42" fill="none" stroke={edge} strokeWidth="1.5" strokeDasharray="4 6" opacity="0.85" />
          <path d="M155 68 V164 M107 116 H203 M122 83 L188 149 M188 83 L122 149" stroke="#fff" strokeWidth="1.2" opacity="0.45" />
        </svg>
      );
    case 'scroll-ribbon':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="12" y="12" width="286" height="176" rx="8" fill="none" stroke={accent} strokeWidth="2.2" opacity="0.85" />
          <rect x="18" y="18" width="274" height="164" rx="4" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="6 4" opacity="0.65" />
          <rect x="0" y="110" width="310" height="12" fill={edge} opacity="0.72" />
          <rect x="149" y="0" width="12" height="200" fill={edge} opacity="0.42" />
          <path d="M12 40 C26 40 40 26 40 12 M270 12 C270 26 284 40 298 40 M12 160 C26 160 40 174 40 188 M270 188 C270 174 284 160 298 160" fill="none" stroke={accent} strokeWidth="2.4" />
        </svg>
      );
    case 'rivets':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M14 14 H296 V186 H14 Z" fill="none" stroke={accent} strokeWidth="2" opacity="0.78" />
          <path d="M14 44 L44 14 M266 14 L296 44 M14 156 L44 186 M266 186 L296 156" stroke={accent} strokeWidth="2.5" opacity="0.9" />
          <path d="M155 62 L202 89 V143 L155 170 L108 143 V89 Z" fill="none" stroke={accent} strokeWidth="2" opacity="0.65" />
          {[[26, 26], [284, 26], [26, 174], [284, 174], [82, 174], [228, 174]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill={accent} stroke={edge} strokeWidth="1.5" />
          ))}
        </svg>
      );
    case 'bolt-sash':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="0,150 310,70 310,104 0,184" fill={edge} opacity="0.82" />
          <polygon points="0,184 310,104 310,114 0,194" fill={accent} opacity="0.95" />
          <rect x="8" y="8" width="294" height="184" rx="8" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="16 8" opacity="0.8" />
          <polygon points="56,120 72,120 62,138 78,138 48,172 56,146 44,146" fill={accent} stroke="#141838" strokeWidth="2" />
        </svg>
      );
    case 'gift-ribbon':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="142" y="0" width="26" height="200" fill={edge} opacity="0.92" />
          <rect x="147" y="0" width="16" height="200" fill="none" stroke={accent} strokeWidth="1.8" opacity="0.85" />
          <rect x="0" y="106" width="310" height="22" fill={edge} opacity="0.92" />
          <line x1="0" y1="110" x2="310" y2="110" stroke={accent} strokeWidth="1.8" opacity="0.85" />
          <line x1="0" y1="124" x2="310" y2="124" stroke={accent} strokeWidth="1.8" opacity="0.85" />
        </svg>
      );
    case 'sunburst':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <g stroke={accent} strokeWidth="1.4" opacity="0.45">
            {Array.from({ length: 16 }, (_, i) => {
              const a = (i / 16) * Math.PI * 2;
              return <line key={i} x1="155" y1="116" x2={155 + Math.cos(a) * 190} y2={116 + Math.sin(a) * 160} />;
            })}
          </g>
          <rect x="10" y="10" width="290" height="180" rx="8" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.9" />
          <path d="M10 38 H38 V10 M272 10 V38 H300 M10 162 H38 V190 M272 190 V162 H300" fill="none" stroke={accent} strokeWidth="2.5" />
          <circle cx="155" cy="116" r="52" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="3 5" opacity="0.85" />
        </svg>
      );
    case 'string-tie':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="10" y="10" width="290" height="180" rx="4" fill="none" stroke={edge} strokeWidth="2" strokeDasharray="8 5" opacity="0.55" />
          <line x1="155" y1="90" x2="155" y2="162" stroke={accent} strokeWidth="3.2" opacity="0.9" />
          <circle cx="155" cy="164" r="10" fill="#705136" stroke={edge} strokeWidth="2" />
          <g transform="translate(36 146) rotate(-14)">
            <rect x="0" y="0" width="114" height="24" rx="2" fill="none" stroke={accent} strokeWidth="2" opacity="0.72" />
            <text x="57" y="16" textAnchor="middle" fill={accent} fontSize="11" fontFamily="'Special Elite', monospace" fontWeight="700" opacity="0.8">
              {stampText || 'CONFIDENTIAL'}
            </text>
          </g>
        </svg>
      );
    case 'gothic-corners':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="10" y="10" width="290" height="180" rx="4" fill="none" stroke={edge} strokeWidth="1.8" opacity="0.75" />
          <path d="M10 48 Q26 42 42 10 M300 48 Q284 42 268 10 M10 152 Q26 158 42 190 M300 152 Q284 158 268 190" fill="none" stroke={edge} strokeWidth="2.5" opacity="0.9" />
          <path d="M18 18 L48 18 Q28 28 18 48 Z M292 18 L262 18 Q282 28 292 48 Z M18 182 L48 182 Q28 172 18 152 Z M292 182 L262 182 Q282 172 292 152 Z" fill={accent} opacity="0.28" />
        </svg>
      );
    case 'postmark':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <g transform="translate(210 120)" opacity="0.52" stroke={accent} fill="none">
            <circle cx="0" cy="0" r="24" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="18" strokeWidth="1" strokeDasharray="3 2" />
            <text x="0" y="3" textAnchor="middle" fill={accent} stroke="none" fontSize="7" fontWeight="700" fontFamily="'Quicksand', sans-serif">PAR AVION</text>
            <path d="M26 -8 Q36 -14 46 -8 T66 -8 M26 0 Q36 -6 46 0 T66 0 M26 8 Q36 2 46 8 T66 8" strokeWidth="1.5" />
          </g>
        </svg>
      );
    case 'corner-brackets':
    case 'filigree':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="12" y="12" width="286" height="176" rx="8" fill="none" stroke={accent} strokeWidth="2" opacity="0.82" />
          <path d="M12 42 C24 42 42 24 42 12 M268 12 C268 24 286 42 298 42 M12 158 C24 158 42 176 42 188 M268 188 C268 176 286 158 298 158" fill="none" stroke={edge} strokeWidth="2.8" />
          <rect x="20" y="20" width="270" height="160" rx="5" fill="none" stroke={accent} strokeWidth="1" strokeDasharray="4 5" opacity="0.65" />
        </svg>
      );
    case 'botanical-corners':
    case 'vine-corners':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="12" y="12" width="286" height="176" rx="18" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.85" />
          <g fill={edge} opacity="0.72">
            <circle cx="32" cy="166" r="10" /><circle cx="50" cy="176" r="7" /><circle cx="26" cy="146" r="6" />
            <circle cx="278" cy="166" r="10" /><circle cx="260" cy="176" r="7" /><circle cx="284" cy="146" r="6" />
          </g>
          <g fill={accent} opacity="0.9">
            <circle cx="32" cy="166" r="3.5" /><circle cx="278" cy="166" r="3.5" />
          </g>
        </svg>
      );
    case 'orbit':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <ellipse cx="155" cy="116" rx="108" ry="34" transform="rotate(-16 155 116)" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="6 4" opacity="0.8" />
          <ellipse cx="155" cy="116" rx="74" ry="22" transform="rotate(14 155 116)" fill="none" stroke={edge} strokeWidth="1.4" opacity="0.65" />
          <circle cx="56" cy="142" r="5" fill={accent} />
          <circle cx="256" cy="88" r="4" fill={edge} />
          <circle cx="42" cy="112" r="2.5" fill="#fff" opacity="0.9" />
          <circle cx="274" cy="134" r="2.5" fill="#fff" opacity="0.9" />
        </svg>
      );
    case 'circuit-frame':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <path d="M12 52 V12 H64 M246 12 H298 V52 M12 148 V188 H84 M226 188 H298 V148" fill="none" stroke={accent} strokeWidth="2.6" />
          <path d="M22 126 H58 L72 142 H102 M288 126 H252 L238 142 H208" fill="none" stroke={edge} strokeWidth="1.8" opacity="0.85" />
          {[[102, 142], [208, 142], [64, 12], [246, 12]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.5" fill={i < 2 ? edge : accent} />
          ))}
        </svg>
      );
    case 'stripe-band':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <polygon points="0,164 310,126 310,142 0,180" fill={edge} opacity="0.72" />
          <polygon points="0,180 310,142 310,152 0,190" fill={accent} opacity="0.85" />
        </svg>
      );
    case 'rope-frame':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="12" y="12" width="286" height="176" rx="22" fill="none" stroke={edge} strokeWidth="3.5" strokeDasharray="7 5" opacity="0.85" />
          <path d="M0 156 Q22 142 44 156 T88 156 T132 156 T176 156 T220 156 T264 156 T310 156 V200 H0 Z" fill={accent} opacity="0.28" />
        </svg>
      );
    case 'patch-stitch':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="12" y="12" width="286" height="176" rx="16" fill="none" stroke={accent} strokeWidth="2.8" strokeDasharray="9 7" strokeLinecap="round" opacity="0.9" />
          <rect x="218" y="132" width="60" height="38" rx="6" transform="rotate(-6 248 151)" fill={edge} opacity="0.28" stroke={accent} strokeWidth="2" strokeDasharray="5 4" />
        </svg>
      );
    case 'cafe-band':
      return (
        <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
          <rect x="0" y="132" width="310" height="22" fill={edge} opacity="0.38" />
          <line x1="0" y1="132" x2="310" y2="132" stroke={accent} strokeWidth="1.5" opacity="0.85" />
          <line x1="0" y1="154" x2="310" y2="154" stroke={accent} strokeWidth="1.5" opacity="0.85" />
          <rect x="14" y="14" width="282" height="172" rx="10" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="6 6" opacity="0.65" />
        </svg>
      );
    default:
      return null;
  }
}

const GRAPHIC_PATTERNS = new Set(['plain', 'gingham', 'stripes', 'dots', 'ribbon']);

export default function Envelope({ letter, theme, open = false, onClick, showStamp = true, label = 'Open the envelope' }) {
  const style = letter.envelope === 'theme' ? theme.envelope.style : letter.envelope;
  const body = letter.envColor || theme.envelope.body;
  const flap = letter.envColor ? `color-mix(in srgb, ${letter.envColor} 80%, #4b2448)` : theme.envelope.flap;
  const pattern = letter.envPattern || 'world';
  const useWorld = pattern === 'world';
  const world = WORLD_COVER[theme.id] || {};
  const seal = sealColor(letter, theme);

  const glyphPattern = !GRAPHIC_PATTERNS.has(pattern) && !useWorld ? pattern : null;

  return (
    <motion.button
      type="button"
      className={`envelope env-${style} ${useWorld && world.base ? `env-tex-${world.base}` : ''} ${GRAPHIC_PATTERNS.has(pattern) && pattern !== 'plain' ? `env-pat-${pattern}` : ''} ${open ? 'open' : ''}`}
      onClick={onClick}
      aria-label={label}
      style={{ '--body': body, '--flap': flap, '--env-accent': theme.accent, '--env-seal': seal }}
      whileHover={{ scale: 1.04, rotate: -1.2 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="env-back" />
      <span className="env-liner" aria-hidden="true" />
      <span className="env-letter"><Glyph name="heart" size="14%" color={seal} /></span>
      <span className="env-front">
        {glyphPattern && Array.from({ length: 18 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i % 6) * 16.5 + (Math.floor(i / 6) % 2) * 8 + 2}%`,
              top: `${Math.floor(i / 6) * 32 + 6}%`,
              transform: `rotate(${(i % 3) * 18 - 18}deg)`,
            }}
          >
            <Glyph name={glyphPattern} size="100%" color="#fff" />
          </i>
        ))}
        {pattern === 'ribbon' && (
          <svg className="env-art" viewBox="0 0 310 200" preserveAspectRatio="none" aria-hidden="true">
            <rect x="142" y="0" width="26" height="200" fill={seal} opacity="0.88" />
            <rect x="0" y="106" width="310" height="22" fill={seal} opacity="0.88" />
            <rect x="146" y="0" width="18" height="200" fill="none" stroke="#fff" strokeWidth="1.4" opacity="0.65" />
            <rect x="0" y="110" width="310" height="14" fill="none" stroke="#fff" strokeWidth="1.4" opacity="0.65" />
          </svg>
        )}
        {useWorld && world.detail && (
          <CoverArt
            kind={world.detail}
            accent={world.accent || theme.accent}
            edge={world.edge || seal}
            seal={seal}
            stampText={theme.id === 'detective' ? 'TOP SECRET' : undefined}
          />
        )}
      </span>
      <span className="env-flap" />
      <span className="env-trim" />
      {letter.to && <span className="env-to">For {letter.to}</span>}
      {showStamp && <span className="env-stamp"><Stamp letter={letter} theme={theme} size={40} /></span>}
      <span className="env-seal" style={{ background: seal }}>
        <Glyph name={style === 'heart' ? 'heart' : theme.stamp} size="56%" color="#fff" />
      </span>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={`env-spark s${i}`}><Glyph name="sparkle" size="100%" color={theme.accent} /></span>
      ))}
    </motion.button>
  );
}
