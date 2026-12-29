// Bespoke handcrafted inline SVG characters scaled cleanly to the 200x230 stage viewBox.
// Gradient IDs are scoped per-instance via `uid` so multiple characters on screen never clash.

const C = { transformBox: 'fill-box', transformOrigin: 'center' };

function Doom({ uid }) {
  const steel = `st-${uid}`;
  const cloak = `cl-${uid}`;
  return (
    <g transform="translate(8 6) scale(1.54)">
      <defs>
        <linearGradient id={steel} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E4EAEE" />
          <stop offset="45%" stopColor="#9AA6AC" />
          <stop offset="100%" stopColor="#4F5A5F" />
        </linearGradient>
        <linearGradient id={cloak} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#167048" />
          <stop offset="100%" stopColor="#0D472D" />
        </linearGradient>
      </defs>
      {/* Flowing emerald cloak & cape shoulders */}
      <path d="M18 118 L28 52 Q60 18 92 52 L102 118 Q60 124 18 118 Z" fill={`url(#${cloak})`} stroke="#072819" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Armored shoulder pauldrons peeking inside cloak */}
      <path d="M31 86 Q44 76 58 84 L58 106 L30 106 Z" fill="#6D787E" stroke="#222A2D" strokeWidth="1.6" />
      <path d="M89 86 Q76 76 62 84 L62 106 L90 106 Z" fill="#6D787E" stroke="#222A2D" strokeWidth="1.6" />
      {/* Inner tunic & belt buckle */}
      <rect x="44" y="84" width="32" height="34" fill="#0F4E32" stroke="#082E1E" strokeWidth="1.8" />
      <rect x="44" y="106" width="32" height="6" fill="#4A3418" />
      <rect x="54" y="104" width="12" height="10" rx="1.5" fill="#D4AF37" stroke="#5A4511" strokeWidth="1.2" />
      {/* Deep hood shadow & glowing emerald rim */}
      <path d="M35 50 Q60 12 85 50 L81 79 Q60 92 39 79 Z" fill="#07291B" stroke="#1FB874" strokeWidth="1.7" strokeLinejoin="round" />
      {/* Brushed-steel faceplate */}
      <path d="M44 41 Q60 32 76 41 L74 70 Q60 80 46 70 Z" fill={`url(#${steel})`} stroke="#232B2E" strokeWidth="2" />
      {/* Metallic brow ridge */}
      <path d="M44 48 Q60 43 76 48" fill="none" stroke="#5E6A70" strokeWidth="1.4" />
      {/* Glowing emerald eyes */}
      <path d="M47 49 L57.5 52.5 L49 55.5 Z" fill="#3DF09E" />
      <path d="M73 49 L62.5 52.5 L71 55.5 Z" fill="#3DF09E" />
      {/* Mask rivets & steel cheek lines */}
      <path d="M46 58 L51 60 M74 58 L69 60" stroke="#4D585E" strokeWidth="1.1" strokeLinecap="round" />
      {/* Mask grille */}
      <path d="M50 64 L70 64 M52 68 L68 68 M55 61.5 L55 72 M60 61.5 L60 72 M65 61.5 L65 72" stroke="#2F3B40" strokeWidth="1.5" strokeLinecap="round" />
      {/* Cloak folds over chest */}
      <path d="M26 60 Q36 74 36 116 M94 60 Q84 74 84 116" fill="none" stroke="#082E1E" strokeWidth="1.5" opacity="0.7" />
      {/* Gold shoulder clasps & curved chain */}
      <circle cx="38" cy="84" r="5.2" fill="#D4AF37" stroke="#5A4511" strokeWidth="1.5" />
      <circle cx="82" cy="84" r="5.2" fill="#D4AF37" stroke="#5A4511" strokeWidth="1.5" />
      <circle cx="38" cy="84" r="2" fill="#FFE78A" />
      <circle cx="82" cy="84" r="2" fill="#FFE78A" />
      <path d="M43 84 Q60 93 77 84" fill="none" stroke="#D4AF37" strokeWidth="2.4" strokeLinecap="round" />
      {/* Raised emerald sleeve & armored gauntlet conjuring orb */}
      <path d="M81 74 Q88 67 93 60 L98 63 Q92 73 84 82 Z" fill={`url(#${cloak})`} stroke="#072819" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M90 61 L96 52 L101 55 L96 64 Z" fill={`url(#${steel})`} stroke="#232B2E" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M88 63 L97 67" stroke="#D4AF37" strokeWidth="1.8" strokeLinecap="round" />
      {/* Floating emerald rune orb — centered transform origin */}
      <g style={C}>
        <circle cx="96" cy="40" r="10" fill="#1FB874" opacity="0.35" className="animate-twinkle" />
        <circle cx="96" cy="40" r="6" fill="#3DF09E" opacity="0.65" className="animate-twinkle" />
        <circle cx="96" cy="40" r="3.2" fill="#D9FFEC" />
      </g>
    </g>
  );
}

function Doombot({ uid }) {
  const metal = `db-${uid}`;
  return (
    <g transform="translate(8 10) scale(1.54)">
      <defs>
        <linearGradient id={metal} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D3DCE0" />
          <stop offset="55%" stopColor="#7C8A91" />
          <stop offset="100%" stopColor="#3B454B" />
        </linearGradient>
      </defs>
      <path d="M22 114 L34 68 L86 68 L98 114 Z" fill="#0F5436" stroke="#072819" strokeWidth="2.2" />
      <rect x="38" y="68" width="44" height="40" rx="8" fill={`url(#${metal})`} stroke="#1F262A" strokeWidth="2.2" />
      <circle cx="60" cy="88" r="8" fill="#0B2E20" stroke="#D4AF37" strokeWidth="1.8" />
      <circle cx="60" cy="88" r="4.5" fill="#3DF09E" className="animate-twinkle" />
      <rect x="34" y="28" width="52" height="42" rx="14" fill={`url(#${metal})`} stroke="#1F262A" strokeWidth="2.4" />
      <path d="M36 42 Q60 12 84 42 L80 28 Q60 10 40 28 Z" fill="#136340" stroke="#082E1E" strokeWidth="1.8" />
      <rect x="42" y="42" width="36" height="12" rx="5" fill="#0D261D" stroke="#222B2E" strokeWidth="1.5" />
      <path d="M46 48 L56 48 M64 48 L74 48" stroke="#3DF09E" strokeWidth="3.5" strokeLinecap="round" className="animate-twinkle" />
      <path d="M48 61 H72 M54 58 V64 M60 58 V64 M66 58 V64" stroke="#2F3B40" strokeWidth="1.4" />
      <circle cx="38" cy="70" r="4.5" fill="#D4AF37" stroke="#5A4511" strokeWidth="1.4" />
      <circle cx="82" cy="70" r="4.5" fill="#D4AF37" stroke="#5A4511" strokeWidth="1.4" />
      <circle cx="24" cy="48" r="4" fill="#3DF09E" opacity="0.6" className="animate-twinkle" />
    </g>
  );
}

function EmeraldSentinel() {
  return (
    <g transform="translate(10 12) scale(1.5)">
      <ellipse cx="60" cy="60" rx="44" ry="14" fill="none" stroke="#D4AF37" strokeWidth="2.2" transform="rotate(-22 60 60)" opacity="0.85" />
      <ellipse cx="60" cy="60" rx="40" ry="12" fill="none" stroke="#3DF09E" strokeWidth="1.8" transform="rotate(26 60 60)" opacity="0.8" />
      <path d="M60 16 L84 60 L60 104 L36 60 Z" fill="#0E4A30" stroke="#1FB874" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M60 16 L72 60 L60 104 Z" fill="#18784E" opacity="0.7" />
      <circle cx="60" cy="58" r="14" fill="#08281A" stroke="#D4AF37" strokeWidth="2" />
      <circle cx="60" cy="58" r="9" fill="#1FB874" opacity="0.55" className="animate-twinkle" />
      <circle cx="60" cy="58" r="4.8" fill="#C4FFE4" />
    </g>
  );
}

function SpiderMan({ uid }) {
  const red = `sr-${uid}`;
  const blue = `sb-${uid}`;
  return (
    <g transform="translate(6 6) scale(1.56)">
      <defs>
        <radialGradient id={red} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FF3B47" />
          <stop offset="100%" stopColor="#B81422" />
        </radialGradient>
        <linearGradient id={blue} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A65C9" />
          <stop offset="100%" stopColor="#143270" />
        </linearGradient>
      </defs>
      {/* Trailing silk web line */}
      <path d="M98 48 Q112 24 118 8" stroke="#F8FAFC" strokeWidth="1.8" strokeDasharray="3 2" fill="none" opacity="0.9" />
      {/* Dynamic legs / crouching stance */}
      <path d="M40 102 Q34 116 44 118 L54 116 L54 102 Z" fill={`url(#${red})`} stroke="#141824" strokeWidth="2" />
      <path d="M80 102 Q86 116 76 118 L66 116 L66 102 Z" fill={`url(#${red})`} stroke="#141824" strokeWidth="2" />
      {/* Torso */}
      <path d="M40 76 L80 76 L76 108 L44 108 Z" fill={`url(#${blue})`} stroke="#141824" strokeWidth="2.2" />
      <path d="M46 76 L74 76 L70 100 L50 100 Z" fill={`url(#${red})`} stroke="#141824" strokeWidth="1.6" />
      {/* Web-shooting arms */}
      <path d="M40 78 L24 90 L30 98 L45 88 Z" fill={`url(#${blue})`} stroke="#141824" strokeWidth="2" />
      <circle cx="26" cy="94" r="5.5" fill={`url(#${red})`} stroke="#141824" strokeWidth="1.8" />
      <g className="wave" style={{ transformOrigin: '78px 80px' }}>
        <path d="M78 79 L95 58 L102 64 L84 87 Z" fill={`url(#${blue})`} stroke="#141824" strokeWidth="2" />
        <circle cx="99" cy="57" r="6" fill={`url(#${red})`} stroke="#141824" strokeWidth="1.8" />
        <path d="M98 52 L100 46 M102 54 L106 49" stroke="#C8102E" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* Chest spider emblem */}
      <g fill="#12141E" transform="translate(60 88)">
        <ellipse rx="3.2" ry="4.6" />
        <circle cy="-5.2" r="2.1" />
        <path d="M-2 -3 L-8 -7 L-10 -2 M-3 0 L-9 -1 L-11 4 M-2 2 L-8 6 L-6 10 M2 -3 L8 -7 L10 -2 M3 0 L9 -1 L11 4 M2 2 L8 6 L6 10" stroke="#12141E" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </g>
      {/* Classic waist belt */}
      <path d="M46 100 Q60 107 74 100 L76 106 Q60 112 44 106 Z" fill={`url(#${red})`} stroke="#141824" strokeWidth="1.5" />
      {/* Mask head */}
      <ellipse cx="60" cy="46" rx="26" ry="30" fill={`url(#${red})`} stroke="#141824" strokeWidth="2.5" />
      {/* Crisp mask web pattern */}
      <g stroke="#1C1014" strokeWidth="0.9" fill="none" opacity="0.72">
        <path d="M60 16 V76 M44 20 L76 72 M76 20 L44 72 M35 37 Q60 44 85 37 M35 55 Q60 48 85 55" />
        <ellipse cx="60" cy="46" rx="18" ry="21" />
        <ellipse cx="60" cy="46" rx="10" ry="12" />
      </g>
      {/* Bold slanted white lens eyes with black rims */}
      <path d="M39 43 Q48 36 57 49 Q45 55 39 43 Z" fill="#FFFFFF" stroke="#0D0E14" strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M81 43 Q72 36 63 49 Q75 55 81 43 Z" fill="#FFFFFF" stroke="#0D0E14" strokeWidth="3.4" strokeLinejoin="round" />
      {/* Subtle lens shine */}
      <path d="M43 44 Q48 41 51 46" stroke="#DCEEFF" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M77 44 Q72 41 69 46" stroke="#DCEEFF" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Miles() {
  return (
    <g transform="translate(6 6) scale(1.56)">
      <path d="M40 76 L80 76 L76 112 L44 112 Z" fill="#181924" stroke="#08080E" strokeWidth="2.2" />
      <path d="M40 78 L24 94 L30 100 L44 88 Z" fill="#181924" stroke="#08080E" strokeWidth="2" />
      <path d="M80 78 L96 62 L101 68 L84 88 Z" fill="#181924" stroke="#08080E" strokeWidth="2" />
      <circle cx="99" cy="61" r="5" fill="#E61E3A" stroke="#08080E" strokeWidth="1.5" />
      <path d="M44 76 L60 98 L76 76" fill="none" stroke="#E61E3A" strokeWidth="3.2" />
      <g fill="#E61E3A" transform="translate(60 91)">
        <ellipse rx="3.4" ry="5" />
        <path d="M-2 -3 L-9 -8 L-12 -1 M-3 1 L-10 2 L-8 9 M2 -3 L9 -8 L12 -1 M3 1 L10 2 L8 9" stroke="#E61E3A" strokeWidth="1.5" fill="none" />
      </g>
      <ellipse cx="60" cy="46" rx="26" ry="30" fill="#181924" stroke="#07070D" strokeWidth="2.4" />
      <g stroke="#E61E3A" strokeWidth="1.1" fill="none" opacity="0.88">
        <path d="M60 16 V76 M44 20 L76 72 M76 20 L44 72 M35 39 Q60 45 85 39 M35 55 Q60 48 85 55" />
        <ellipse cx="60" cy="46" rx="18" ry="21" />
      </g>
      <path d="M39 42 Q49 35 57 49 Q45 55 39 42 Z" fill="#FFFFFF" stroke="#E61E3A" strokeWidth="3" strokeLinejoin="round" />
      <path d="M81 42 Q71 35 63 49 Q75 55 81 42 Z" fill="#FFFFFF" stroke="#E61E3A" strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
}

function IronHero({ uid }) {
  const red = `ir-${uid}`;
  const gold = `ig-${uid}`;
  return (
    <g transform="translate(8 6) scale(1.54)">
      <defs>
        <linearGradient id={red} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E62A36" />
          <stop offset="100%" stopColor="#8E1019" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="100%" stopColor="#C98A18" />
        </linearGradient>
      </defs>
      {/* Shoulders & chest armor */}
      <path d="M32 78 L88 78 L84 114 L36 114 Z" fill={`url(#${red})`} stroke="#450A0E" strokeWidth="2.2" />
      <circle cx="33" cy="84" r="10" fill={`url(#${gold})`} stroke="#6B4408" strokeWidth="1.8" />
      <circle cx="87" cy="84" r="10" fill={`url(#${gold})`} stroke="#6B4408" strokeWidth="1.8" />
      {/* Repulsor hand glow */}
      <g style={C}>
        <circle cx="94" cy="64" r="10" fill="#7BF5FF" opacity="0.45" className="animate-twinkle" />
        <circle cx="94" cy="64" r="4.5" fill="#E8FFFF" />
      </g>
      {/* Arc reactor core */}
      <circle cx="60" cy="94" r="10" fill="#3B1214" stroke={`url(#${gold})`} strokeWidth="2.4" />
      <circle cx="60" cy="94" r="6.5" fill="#7BF5FF" className="animate-twinkle" />
      <circle cx="60" cy="94" r="3.4" fill="#FFFFFF" />
      {/* Helmet */}
      <path d="M38 42 Q38 18 60 18 Q82 18 82 42 L78 70 Q60 78 42 70 Z" fill={`url(#${red})`} stroke="#450A0E" strokeWidth="2.4" />
      {/* Gold faceplate */}
      <path d="M44 36 L52 36 L54 28 L66 28 L68 36 L76 36 L75 64 L66 71 L54 71 L45 64 Z" fill={`url(#${gold})`} stroke="#6B4408" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Glowing eyes */}
      <path d="M46 47 L57 49 L56 53 L47 52 Z" fill="#C9FBFF" stroke="#1E4B5A" strokeWidth="1.1" />
      <path d="M74 47 L63 49 L64 53 L73 52 Z" fill="#C9FBFF" stroke="#1E4B5A" strokeWidth="1.1" />
      {/* Mouth slit */}
      <path d="M52 64 H68" stroke="#6B4408" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  );
}

function Elsa({ uid }) {
  const gown = `eg-${uid}`;
  const hair = `eh-${uid}`;
  return (
    <g transform="translate(8 4) scale(1.56)">
      <defs>
        <linearGradient id={gown} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B8F0FF" />
          <stop offset="55%" stopColor="#5BB8E8" />
          <stop offset="100%" stopColor="#2F72B8" />
        </linearGradient>
        <linearGradient id={hair} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="100%" stopColor="#E6DCBE" />
        </linearGradient>
      </defs>
      {/* Translucent frost cape */}
      <path d="M44 76 L14 118 Q60 128 106 118 L76 76 Z" fill="#B5EEFF" opacity="0.45" stroke="#85D8FA" strokeWidth="1.4" />
      {/* Gown */}
      <path d="M46 76 L74 76 L86 122 Q60 128 34 122 Z" fill={`url(#${gown})`} stroke="#2B5B8F" strokeWidth="2" />
      <path d="M46 76 L60 88 L74 76" fill="#E3F8FF" opacity="0.8" />
      {/* Snowflake chest sparkle */}
      <g stroke="#FFFFFF" strokeWidth="1.4" transform="translate(60 95)" opacity="0.9">
        <path d="M0-6 V6 M-6 0 H6 M-4-4 L4 4 M-4 4 L4-4" />
      </g>
      {/* Neck & arms */}
      <rect x="55" y="66" width="10" height="12" rx="4" fill="#FBE0D0" />
      <path d="M46 78 L32 96" stroke="#C7F1FF" strokeWidth="7" strokeLinecap="round" />
      <path d="M74 78 L92 60" stroke="#C7F1FF" strokeWidth="7" strokeLinecap="round" />
      {/* Back platinum hair */}
      <path d="M36 52 Q32 22 60 20 Q88 22 84 52 Z" fill={`url(#${hair})`} stroke="#B8A986" strokeWidth="1.6" />
      {/* Face */}
      <ellipse cx="60" cy="48" rx="20" ry="22" fill="#FDE6D8" stroke="#C69D88" strokeWidth="1.6" />
      {/* Side-swept platinum bangs */}
      <path d="M38 45 Q44 18 68 21 Q82 23 82 40 Q68 30 50 38 Q42 42 38 45 Z" fill={`url(#${hair})`} stroke="#B8A986" strokeWidth="1.5" />
      {/* Iconic long side braid draped over shoulder */}
      <g fill={`url(#${hair})`} stroke="#B8A986" strokeWidth="1.4">
        <ellipse cx="42" cy="60" rx="8" ry="7" />
        <ellipse cx="38" cy="70" rx="7.5" ry="6.5" />
        <ellipse cx="35" cy="80" rx="6.8" ry="6" />
        <ellipse cx="33" cy="89" rx="6" ry="5.5" />
        <ellipse cx="32" cy="97" rx="5" ry="4.8" />
        <path d="M29 101 L32 108 L35 101 Z" />
      </g>
      {/* Tiny snowflakes tucked into braid */}
      <circle cx="40" cy="66" r="2" fill="#7CE4FF" />
      <circle cx="35" cy="82" r="2" fill="#FFFFFF" />
      {/* Expressive ice-blue eyes */}
      <ellipse cx="52" cy="49" rx="4.2" ry="5" fill="#2A8AD4" />
      <ellipse cx="68" cy="49" rx="4.2" ry="5" fill="#2A8AD4" />
      <circle cx="52" cy="49" r="2.2" fill="#17334F" />
      <circle cx="68" cy="49" r="2.2" fill="#17334F" />
      <circle cx="53.5" cy="47" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="47" r="1.4" fill="#FFFFFF" />
      {/* Eyelashes & serene smile */}
      <path d="M47 45 Q52 42 56 46 M64 46 Q68 42 73 45" stroke="#4D3D38" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="46" cy="56" rx="4" ry="2.2" fill="#F99EB2" opacity="0.45" />
      <ellipse cx="74" cy="56" rx="4" ry="2.2" fill="#F99EB2" opacity="0.45" />
      <path d="M55 60 Q60 64 65 60" stroke="#B86B74" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* Floating glowing ice magic snowflake */}
      <g style={C}>
        <circle cx="96" cy="46" r="12" fill="#8AE8FF" opacity="0.35" className="animate-twinkle" />
        <g stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" transform="translate(96 46)" className="animate-twinkle" style={C}>
          <path d="M0-9 V9 M-9 0 H9 M-6.5-6.5 L6.5 6.5 M-6.5 6.5 L6.5-6.5" />
        </g>
      </g>
    </g>
  );
}

function Anna() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Magenta travel cape */}
      <path d="M40 76 L16 118 Q60 128 104 118 L80 76 Z" fill="#A8245E" stroke="#5A0F32" strokeWidth="2.1" />
      {/* Skirt & black Nordic bodice */}
      <path d="M44 92 L76 92 L84 122 Q60 128 36 122 Z" fill="#1F6680" stroke="#103645" strokeWidth="1.8" />
      <path d="M46 74 L74 74 L72 95 L48 95 Z" fill="#1B2230" stroke="#0F131B" strokeWidth="1.8" />
      {/* Gold Nordic embroidery accents */}
      <path d="M52 84 Q60 80 68 84 M60 82 V92" stroke="#62C7C4" strokeWidth="1.8" fill="none" />
      <circle cx="60" cy="80" r="2.2" fill="#E8B84A" />
      {/* Magenta cape collar clasp */}
      <path d="M42 74 Q60 82 78 74 L76 82 Q60 88 44 82 Z" fill="#C42C6E" stroke="#5A0F32" strokeWidth="1.5" />
      <circle cx="60" cy="81" r="4.2" fill="#E8B84A" stroke="#7A5210" strokeWidth="1.4" />
      {/* Twin auburn braids */}
      <g fill="#A84A26" stroke="#5C2310" strokeWidth="1.4">
        <ellipse cx="38" cy="60" rx="6.5" ry="6" />
        <ellipse cx="35" cy="70" rx="6" ry="5.5" />
        <ellipse cx="33" cy="80" rx="5.5" ry="5.2" />
        <ellipse cx="82" cy="60" rx="6.5" ry="6" />
        <ellipse cx="85" cy="70" rx="6" ry="5.5" />
        <ellipse cx="87" cy="80" rx="5.5" ry="5.2" />
      </g>
      <circle cx="33" cy="85" r="2.2" fill="#62C7C4" />
      <circle cx="87" cy="85" r="2.2" fill="#62C7C4" />
      {/* Hair back */}
      <path d="M36 52 Q34 22 60 20 Q86 22 84 52 Z" fill="#B5522B" stroke="#5C2310" strokeWidth="1.7" />
      {/* Face */}
      <ellipse cx="60" cy="48" rx="20" ry="22" fill="#FDE4D2" stroke="#C6957B" strokeWidth="1.6" />
      {/* Auburn bangs with signature snow-white streak! */}
      <path d="M38 45 Q44 18 68 20 Q82 22 82 42 Q68 30 50 38 Z" fill="#B5522B" stroke="#5C2310" strokeWidth="1.5" />
      <path d="M52 24 Q47 36 44 50 Q48 52 54 34 Z" fill="#F2F6FC" opacity="0.92" />
      {/* Bright teal-green eyes & cute freckles */}
      <ellipse cx="52" cy="49" rx="4.2" ry="5" fill="#32998C" />
      <ellipse cx="68" cy="49" rx="4.2" ry="5" fill="#32998C" />
      <circle cx="52" cy="49" r="2.1" fill="#18332F" />
      <circle cx="68" cy="49" r="2.1" fill="#18332F" />
      <circle cx="53.5" cy="47" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="47" r="1.4" fill="#FFFFFF" />
      <g fill="#D98B6A" opacity="0.8">
        <circle cx="46" cy="55" r="1" /><circle cx="49" cy="57" r="1" />
        <circle cx="74" cy="55" r="1" /><circle cx="71" cy="57" r="1" />
      </g>
      <path d="M53 60 Q60 66 67 60" stroke="#B55464" strokeWidth="1.9" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Olaf() {
  return (
    <g transform="translate(8 6) scale(1.54)">
      {/* Twig arms */}
      <path d="M40 72 L18 58 M24 62 L20 52 M24 62 L14 64" stroke="#6E4427" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <g className="wave" style={{ transformOrigin: '80px 72px' }}>
        <path d="M80 72 L102 52 M96 58 L98 46 M96 58 L107 56" stroke="#6E4427" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      </g>
      {/* Cute snow feet */}
      <ellipse cx="48" cy="116" rx="9" ry="5.5" fill="#FFFFFF" stroke="#8FB4CC" strokeWidth="1.8" />
      <ellipse cx="72" cy="116" rx="9" ry="5.5" fill="#FFFFFF" stroke="#8FB4CC" strokeWidth="1.8" />
      {/* Bottom snowball */}
      <ellipse cx="60" cy="100" rx="26" ry="20" fill="#FFFFFF" stroke="#8FB4CC" strokeWidth="2.2" />
      {/* Middle snowball */}
      <ellipse cx="60" cy="74" rx="18" ry="15" fill="#FFFFFF" stroke="#8FB4CC" strokeWidth="2.2" />
      {/* Three coal buttons */}
      <circle cx="60" cy="72" r="3.8" fill="#2A2F38" />
      <circle cx="60" cy="94" r="4.2" fill="#2A2F38" />
      <circle cx="60" cy="106" r="4.2" fill="#2A2F38" />
      {/* Twig hair tufts */}
      <path d="M58 20 L54 8 M60 20 L61 6 M62 20 L68 10" stroke="#6E4427" strokeWidth="2.6" strokeLinecap="round" />
      {/* Tall goofy rounded head */}
      <path d="M40 42 Q40 19 60 19 Q80 19 80 42 Q82 62 60 64 Q38 62 40 42 Z" fill="#FFFFFF" stroke="#8FB4CC" strokeWidth="2.2" />
      {/* Expressive eyes & happy brows */}
      <path d="M46 31 Q51 27 56 31 M64 31 Q69 27 74 31" stroke="#5A3924" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="52" cy="39" rx="5.2" ry="6.2" fill="#FFFFFF" stroke="#364657" strokeWidth="1.6" />
      <ellipse cx="68" cy="39" rx="5.2" ry="6.2" fill="#FFFFFF" stroke="#364657" strokeWidth="1.6" />
      <circle cx="53" cy="40" r="2.7" fill="#1F242D" />
      <circle cx="67" cy="40" r="2.7" fill="#1F242D" />
      <circle cx="54" cy="38.5" r="1.1" fill="#FFFFFF" />
      <circle cx="68" cy="38.5" r="1.1" fill="#FFFFFF" />
      {/* Bright carrot nose */}
      <path d="M58 44 L78 49 L58 51 Z" fill="#FF7B24" stroke="#B5460B" strokeWidth="1.4" strokeLinejoin="round" />
      {/* Classic wide grin with single buck tooth! */}
      <path d="M46 52 Q60 65 74 52 Q60 56 46 52 Z" fill="#3B2324" />
      <rect x="55" y="53.5" width="10" height="5.5" rx="1.2" fill="#FFFFFF" />
    </g>
  );
}

function Harry({ uid }) {
  const scarf = `hs-${uid}`;
  return (
    <g transform="translate(8 4) scale(1.56)">
      <defs>
        <linearGradient id={scarf} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#A61C2E" />
          <stop offset="33%" stopColor="#E6B23C" />
          <stop offset="66%" stopColor="#A61C2E" />
          <stop offset="100%" stopColor="#E6B23C" />
        </linearGradient>
      </defs>
      {/* Flowing dark wizard robe */}
      <path d="M36 74 L84 74 L92 122 L28 122 Z" fill="#1B1D26" stroke="#0C0D12" strokeWidth="2.2" />
      {/* White shirt & crimson house tie */}
      <path d="M50 74 L60 88 L70 74 Z" fill="#F2F0EC" />
      <path d="M58 80 L62 80 L64 102 L60 107 L56 102 Z" fill="#9E1B2B" />
      <path d="M57 86 L63 87 M57 93 L63 94" stroke="#EAB839" strokeWidth="2" />
      {/* Striped wizard scarf */}
      <path d="M38 71 Q60 82 82 71 L80 82 Q60 92 40 82 Z" fill={`url(#${scarf})`} stroke="#5A0F18" strokeWidth="1.5" />
      <path d="M68 79 L74 104 L64 106 L61 81 Z" fill={`url(#${scarf})`} stroke="#5A0F18" strokeWidth="1.4" />
      {/* Wand & glowing Lumos spell spark */}
      <path d="M84 82 L99 58" stroke="#6E4425" strokeWidth="3.6" strokeLinecap="round" />
      <g style={C}>
        <circle cx="101" cy="54" r="10" fill="#FFE26A" opacity="0.42" className="animate-twinkle" />
        <path d="M101 46 L103 52 L109 54 L103 56 L101 62 L99 56 L93 54 L99 52 Z" fill="#FFF9D6" className="animate-twinkle" style={C} />
      </g>
      {/* Face */}
      <ellipse cx="60" cy="46" rx="22" ry="24" fill="#FADEC8" stroke="#BA927A" strokeWidth="1.8" />
      {/* Messy tousled jet-black hair */}
      <path d="M34 44 C30 22 46 12 60 14 C78 12 90 24 86 44 L80 34 L74 40 L68 28 L58 38 L52 28 L44 38 Z" fill="#181920" stroke="#090A0D" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Signature lightning bolt scar */}
      <path d="M63 26 L59 33 L63 34 L59 41" fill="none" stroke="#F0483A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      {/* Emerald eyes */}
      <circle cx="49" cy="48" r="3.6" fill="#2A7A4F" />
      <circle cx="71" cy="48" r="3.6" fill="#2A7A4F" />
      <circle cx="50" cy="46.8" r="1.3" fill="#FFFFFF" />
      <circle cx="72" cy="46.8" r="1.3" fill="#FFFFFF" />
      {/* Iconic round wire glasses */}
      <g fill="none" stroke="#1E1E24" strokeWidth="2.4">
        <circle cx="49" cy="48" r="9.5" />
        <circle cx="71" cy="48" r="9.5" />
        <path d="M58.5 48 Q60 45 61.5 48" />
      </g>
      <path d="M55 61 Q60 65 65 61" stroke="#A66558" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Hermione() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Voluminous bushy wavy chestnut hair (back layer) */}
      <path d="M30 82 Q20 62 28 40 Q32 14 60 14 Q88 14 92 40 Q100 62 90 82 Q82 90 74 82 L46 82 Q38 90 30 82 Z" fill="#6E4126" stroke="#3D2112" strokeWidth="2" />
      {/* Wizard robe & gray sweater */}
      <path d="M36 74 L84 74 L92 122 L28 122 Z" fill="#1E202B" stroke="#0D0E14" strokeWidth="2.2" />
      <path d="M46 74 L74 74 L72 110 L48 110 Z" fill="#6B7280" />
      <path d="M52 74 L60 86 L68 74 Z" fill="#F8FAFC" />
      <path d="M58 80 L62 80 L64 98 L60 103 L56 98 Z" fill="#9E1B2B" />
      <path d="M57 86 L63 87 M57 92 L63 93" stroke="#EAB839" strokeWidth="1.8" />
      {/* Open glowing spellbook */}
      <g transform="translate(22 86) rotate(-10)">
        <path d="M0 4 Q16 0 28 6 Q40 0 56 4 L56 26 Q40 22 28 28 Q16 22 0 26 Z" fill="#FFF7DF" stroke="#6B3E26" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M28 6 V28" stroke="#6B3E26" strokeWidth="2" />
        <path d="M6 12 H22 M6 17 H20 M34 12 H50 M34 17 H48" stroke="#B8955A" strokeWidth="1.3" strokeLinecap="round" />
      </g>
      {/* Wand with soft sparkle */}
      <path d="M84 82 L99 60" stroke="#7A4C2C" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="101" cy="56" r="5" fill="#FDE68A" opacity="0.7" className="animate-twinkle" />
      {/* Face */}
      <ellipse cx="60" cy="46" rx="20" ry="22" fill="#F9DCC6" stroke="#BA9075" strokeWidth="1.6" />
      {/* Wavy chestnut bangs */}
      <path d="M36 46 Q42 18 60 20 Q80 18 84 46 Q74 30 60 36 Q46 30 36 46 Z" fill="#7A492C" stroke="#3D2112" strokeWidth="1.7" />
      {/* Warm brown eyes */}
      <ellipse cx="52" cy="48" rx="4" ry="4.8" fill="#4A2E1B" />
      <ellipse cx="68" cy="48" rx="4" ry="4.8" fill="#4A2E1B" />
      <circle cx="53.5" cy="46" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="46" r="1.4" fill="#FFFFFF" />
      <ellipse cx="45" cy="55" rx="3.8" ry="2" fill="#F294A8" opacity="0.45" />
      <ellipse cx="75" cy="55" rx="3.8" ry="2" fill="#F294A8" opacity="0.45" />
      <path d="M54 59 Q60 64 66 59" stroke="#AD5B5B" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Ron() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Wizard robe */}
      <path d="M36 74 L84 74 L92 122 L28 122 Z" fill="#1E202B" stroke="#0D0E14" strokeWidth="2.2" />
      {/* Maroon hand-knit sweater with golden "R" */}
      <path d="M46 74 L74 74 L76 116 L44 116 Z" fill="#7A2131" stroke="#420E18" strokeWidth="1.6" />
      <text x="60" y="102" textAnchor="middle" fill="#F0C24B" fontSize="21" fontWeight="700" fontFamily="'EB Garamond', serif">R</text>
      {/* Wand with cheeky golden spark */}
      <path d="M84 82 L100 62" stroke="#6E462A" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="102" cy="58" r="5" fill="#FBBF24" opacity="0.7" className="animate-twinkle" />
      {/* Face */}
      <ellipse cx="60" cy="46" rx="22" ry="24" fill="#FCE2CD" stroke="#BD9176" strokeWidth="1.7" />
      {/* Bright tousled ginger hair */}
      <path d="M34 45 C32 22 44 13 60 15 C76 13 88 22 86 45 Q78 30 68 35 Q60 22 50 36 Q42 30 34 45 Z" fill="#D95B26" stroke="#7A2E10" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Bright friendly eyes & freckles */}
      <circle cx="51" cy="48" r="3.6" fill="#3B6EA8" />
      <circle cx="69" cy="48" r="3.6" fill="#3B6EA8" />
      <circle cx="52" cy="46.6" r="1.3" fill="#FFFFFF" />
      <circle cx="70" cy="46.6" r="1.3" fill="#FFFFFF" />
      <g fill="#C9734E" opacity="0.85">
        <circle cx="44" cy="54" r="1.2" /><circle cx="48" cy="56" r="1.1" /><circle cx="46" cy="58" r="1" />
        <circle cx="76" cy="54" r="1.2" /><circle cx="72" cy="56" r="1.1" /><circle cx="74" cy="58" r="1" />
      </g>
      <path d="M53 61 Q60 66 67 61" stroke="#A65E4E" strokeWidth="1.9" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Hedwig() {
  return (
    <g transform="translate(8 8) scale(1.54)">
      {/* Owl feet */}
      <path d="M48 112 L44 118 M50 112 L50 119 M52 112 L56 118 M68 112 L64 118 M70 112 L70 119 M72 112 L76 118" stroke="#36323B" strokeWidth="3" strokeLinecap="round" />
      {/* Snowy round body */}
      <ellipse cx="60" cy="78" rx="30" ry="36" fill="#FAFBFD" stroke="#8F97A8" strokeWidth="2.2" />
      {/* Folded wings with crescent flecks */}
      <path d="M30 70 Q20 90 36 106 Q46 92 40 70 Z" fill="#EDF1F7" stroke="#8F97A8" strokeWidth="1.8" />
      <path d="M90 70 Q100 90 84 106 Q74 92 80 70 Z" fill="#EDF1F7" stroke="#8F97A8" strokeWidth="1.8" />
      <g fill="#474E5E" opacity="0.6">
        <path d="M46 78 q4 4 8 0 M66 78 q4 4 8 0 M56 88 q4 4 8 0 M48 96 q4 4 8 0 M64 96 q4 4 8 0" stroke="#474E5E" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
      {/* Head */}
      <ellipse cx="60" cy="40" rx="24" ry="22" fill="#FFFFFF" stroke="#8F97A8" strokeWidth="2.2" />
      {/* Fierce amber eyes */}
      <circle cx="50" cy="40" r="6.5" fill="#F5A623" stroke="#2D2733" strokeWidth="1.8" />
      <circle cx="70" cy="40" r="6.5" fill="#F5A623" stroke="#2D2733" strokeWidth="1.8" />
      <circle cx="50" cy="40" r="3" fill="#17141C" />
      <circle cx="70" cy="40" r="3" fill="#17141C" />
      <circle cx="51.5" cy="38.2" r="1.4" fill="#FFFFFF" />
      <circle cx="71.5" cy="38.2" r="1.4" fill="#FFFFFF" />
      {/* Beak holding cream Hogwarts letter with red wax seal! */}
      <path d="M56 44 L64 44 L60 52 Z" fill="#3D3842" />
      <g transform="translate(60 58) rotate(-4)">
        <rect x="-18" y="-10" width="36" height="22" rx="2" fill="#FFF3D6" stroke="#8A6E4B" strokeWidth="1.6" />
        <path d="M-18 -10 L0 3 L18 -10" fill="none" stroke="#8A6E4B" strokeWidth="1.4" />
        <circle cx="0" cy="3" r="4.2" fill="#B3263E" />
      </g>
    </g>
  );
}

function HelloKitty() {
  return (
    <g transform="translate(6 6) scale(1.56)">
      {/* Cute little waving arm */}
      <g className="wave" style={{ transformOrigin: '80px 84px' }}>
        <ellipse cx="90" cy="80" rx="8" ry="12" transform="rotate(35 90 80)" fill="#FFFFFF" stroke="#231D22" strokeWidth="2.8" />
      </g>
      <ellipse cx="30" cy="88" rx="8" ry="11" transform="rotate(-30 30 88)" fill="#FFFFFF" stroke="#231D22" strokeWidth="2.8" />
      {/* Little white feet */}
      <ellipse cx="48" cy="114" rx="10" ry="6" fill="#FFFFFF" stroke="#231D22" strokeWidth="2.6" />
      <ellipse cx="72" cy="114" rx="10" ry="6" fill="#FFFFFF" stroke="#231D22" strokeWidth="2.6" />
      {/* White tee & rosy pink overalls */}
      <path d="M38 78 L82 78 L86 112 L34 112 Z" fill="#FF6B9C" stroke="#231D22" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M40 78 L50 78 L50 88 L40 88 Z M70 78 L80 78 L80 88 L70 88 Z" fill="#FFFFFF" stroke="#231D22" strokeWidth="2.2" />
      <rect x="44" y="76" width="32" height="10" rx="3" fill="#FFFFFF" stroke="#231D22" strokeWidth="2.2" />
      <circle cx="48" cy="87" r="3" fill="#FFD942" stroke="#231D22" strokeWidth="1.4" />
      <circle cx="72" cy="87" r="3" fill="#FFD942" stroke="#231D22" strokeWidth="1.4" />
      {/* Iconic wide oval white kitten head with pointed ears */}
      <path d="M26 52 C26 32 38 22 44 16 L51 28 Q60 26 69 28 L76 16 C82 22 94 32 94 52 C94 74 78 82 60 82 C42 82 26 74 26 52 Z" fill="#FFFFFF" stroke="#231D22" strokeWidth="3" strokeLinejoin="round" />
      {/* Wide-set classic black oval eyes (NO mouth!) */}
      <ellipse cx="43" cy="54" rx="3.4" ry="4.6" fill="#231D22" />
      <ellipse cx="77" cy="54" rx="3.4" ry="4.6" fill="#231D22" />
      {/* Iconic sunny yellow oval nose */}
      <ellipse cx="60" cy="60" rx="4.8" ry="3.4" fill="#FFD93D" stroke="#231D22" strokeWidth="2.2" />
      {/* 3 crisp whiskers on each side */}
      <g stroke="#231D22" strokeWidth="2.5" strokeLinecap="round">
        <path d="M16 50 L30 52 M15 58 L29 58 M18 66 L31 64" />
        <path d="M104 50 L90 52 M105 58 L91 58 M102 66 L89 64" />
      </g>
      {/* Signature oversized glossy red bow on left ear */}
      <g transform="translate(76 28) rotate(22)">
        <ellipse cx="-11" cy="0" rx="10" ry="8.5" fill="#F0243E" stroke="#231D22" strokeWidth="2.6" />
        <ellipse cx="11" cy="0" rx="10" ry="8.5" fill="#F0243E" stroke="#231D22" strokeWidth="2.6" />
        <circle cx="-11" cy="0" r="2.8" fill="#B51228" />
        <circle cx="11" cy="0" r="2.8" fill="#B51228" />
        <circle cx="0" cy="0" r="6" fill="#F0243E" stroke="#231D22" strokeWidth="2.6" />
      </g>
    </g>
  );
}

function MelodyBunny() {
  return (
    <g transform="translate(6 6) scale(1.56)">
      {/* Pastel pink bunny hood & body */}
      <ellipse cx="44" cy="24" rx="10" ry="22" transform="rotate(-12 44 24)" fill="#FF92B8" stroke="#4D2938" strokeWidth="2.4" />
      {/* Playful floppy folded ear */}
      <path d="M74 28 Q92 14 96 34 Q90 48 76 42 Z" fill="#FF92B8" stroke="#4D2938" strokeWidth="2.4" />
      {/* Cute dress */}
      <path d="M40 80 L80 80 L88 114 Q60 120 32 114 Z" fill="#FFE0EB" stroke="#4D2938" strokeWidth="2.4" />
      <path d="M40 78 Q60 92 80 78 L80 86 Q60 98 40 86 Z" fill="#FF92B8" stroke="#4D2938" strokeWidth="2" />
      {/* Hood dome */}
      <ellipse cx="60" cy="54" rx="30" ry="26" fill="#FF92B8" stroke="#4D2938" strokeWidth="2.6" />
      {/* White face window */}
      <ellipse cx="60" cy="58" rx="22" ry="18" fill="#FFFFFF" stroke="#4D2938" strokeWidth="2" />
      <circle cx="50" cy="57" r="3" fill="#2B1C24" />
      <circle cx="70" cy="57" r="3" fill="#2B1C24" />
      <ellipse cx="60" cy="61" rx="3.4" ry="2.4" fill="#FFD147" stroke="#4D2938" strokeWidth="1.5" />
      <ellipse cx="44" cy="63" rx="3.5" ry="2" fill="#FFB3CC" />
      <ellipse cx="76" cy="63" rx="3.5" ry="2" fill="#FFB3CC" />
      {/* White daisy bow on hood */}
      <g transform="translate(42 36)">
        <circle cx="-5" cy="0" r="4.5" fill="#FFFFFF" stroke="#4D2938" strokeWidth="1.6" />
        <circle cx="5" cy="0" r="4.5" fill="#FFFFFF" stroke="#4D2938" strokeWidth="1.6" />
        <circle cx="0" cy="-5" r="4.5" fill="#FFFFFF" stroke="#4D2938" strokeWidth="1.6" />
        <circle cx="0" cy="5" r="4.5" fill="#FFFFFF" stroke="#4D2938" strokeWidth="1.6" />
        <circle cx="0" cy="0" r="3.5" fill="#FFD942" />
      </g>
    </g>
  );
}

function CinnamonPup() {
  return (
    <g transform="translate(6 14) scale(1.56)">
      {/* Fluffy cloud puff seat */}
      <path d="M22 92 Q20 76 38 78 Q48 64 66 72 Q84 62 94 78 Q106 80 98 94 Q60 102 22 92 Z" fill="#E3F4FF" stroke="#76A8CC" strokeWidth="2" />
      {/* Iconic long floppy puppy ears */}
      <ellipse cx="22" cy="56" rx="18" ry="10" transform="rotate(-14 22 56)" fill="#FFFFFF" stroke="#5A7EA0" strokeWidth="2.4" />
      <ellipse cx="98" cy="56" rx="18" ry="10" transform="rotate(14 98 56)" fill="#FFFFFF" stroke="#5A7EA0" strokeWidth="2.4" />
      {/* Little curled puppy tail & body */}
      <ellipse cx="60" cy="76" rx="18" ry="13" fill="#FFFFFF" stroke="#5A7EA0" strokeWidth="2.2" />
      {/* Chubby white puppy head */}
      <ellipse cx="60" cy="50" rx="26" ry="21" fill="#FFFFFF" stroke="#5A7EA0" strokeWidth="2.5" />
      {/* Soft sky-blue eyes & blush */}
      <ellipse cx="47" cy="52" rx="3.4" ry="4.4" fill="#4BA3E3" />
      <ellipse cx="73" cy="52" rx="3.4" ry="4.4" fill="#4BA3E3" />
      <ellipse cx="42" cy="58" rx="4.5" ry="2.6" fill="#FFB8CE" opacity="0.8" />
      <ellipse cx="78" cy="58" rx="4.5" ry="2.6" fill="#FFB8CE" opacity="0.8" />
      <path d="M55 56 Q60 60 65 56" stroke="#5A7EA0" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function SnowWhite() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Iconic golden yellow flowing gown skirt */}
      <path d="M44 84 L76 84 L96 122 Q60 128 24 122 Z" fill="#FFD342" stroke="#9C6F12" strokeWidth="2.1" />
      {/* Upright white Tudor collar */}
      <path d="M40 66 L48 78 L72 78 L80 66 L72 72 L60 72 L48 72 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
      {/* Sapphire blue bodice with red puff sleeves */}
      <path d="M46 74 L74 74 L72 90 L48 90 Z" fill="#1F4A9C" stroke="#10295A" strokeWidth="1.8" />
      <ellipse cx="42" cy="78" rx="9" ry="7" fill="#1F4A9C" stroke="#10295A" strokeWidth="1.6" />
      <ellipse cx="78" cy="78" rx="9" ry="7" fill="#1F4A9C" stroke="#10295A" strokeWidth="1.6" />
      <path d="M39 76 V81 M45 76 V81 M75 76 V81 M81 76 V81" stroke="#E02F42" strokeWidth="2.5" strokeLinecap="round" />
      {/* Glossy red apple held out */}
      <circle cx="88" cy="96" r="8" fill="#E62436" stroke="#6E0F17" strokeWidth="1.5" />
      <path d="M88 88 Q90 83 94 84" stroke="#4D8A3B" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Classic jet-black wavy bob */}
      <path d="M34 52 Q30 22 60 20 Q90 22 86 52 Q88 68 78 72 L42 72 Q32 68 34 52 Z" fill="#1A1821" stroke="#08070B" strokeWidth="1.8" />
      {/* Face */}
      <ellipse cx="60" cy="48" rx="19" ry="20" fill="#FFF0E6" stroke="#C79F8E" strokeWidth="1.5" />
      {/* Classic upright red ribbon bow headband */}
      <path d="M38 38 Q60 22 82 38" fill="none" stroke="#E02438" strokeWidth="4.2" />
      <g transform="translate(60 23)" fill="#E02438" stroke="#6E0F17" strokeWidth="1.4">
        <path d="M0 0 L-12 -10 L-15 2 Z M0 0 L12 -10 L15 2 Z" />
        <circle r="4" />
      </g>
      <ellipse cx="52" cy="49" rx="3.6" ry="4.4" fill="#4A2E20" />
      <ellipse cx="68" cy="49" rx="3.6" ry="4.4" fill="#4A2E20" />
      <circle cx="53.5" cy="47.2" r="1.2" fill="#FFFFFF" />
      <circle cx="69.5" cy="47.2" r="1.2" fill="#FFFFFF" />
      <ellipse cx="45" cy="55" rx="4" ry="2" fill="#F99EB2" opacity="0.55" />
      <ellipse cx="75" cy="55" rx="4" ry="2" fill="#F99EB2" opacity="0.55" />
      <path d="M55 59 Q60 63 65 59" stroke="#C93445" strokeWidth="2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Cinderella() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Sparkling sky-blue satin ballgown */}
      <path d="M44 78 L76 78 L98 122 Q60 130 22 122 Z" fill="#8CD0FF" stroke="#367BB8" strokeWidth="2.1" />
      <path d="M28 106 Q44 92 60 106 Q76 92 92 106 L98 122 Q60 130 22 122 Z" fill="#CBEBFF" opacity="0.7" />
      <ellipse cx="42" cy="78" rx="9" ry="7" fill="#E3F5FF" stroke="#629EC9" strokeWidth="1.5" />
      <ellipse cx="78" cy="78" rx="9" ry="7" fill="#E3F5FF" stroke="#629EC9" strokeWidth="1.5" />
      {/* Black velvet choker */}
      <rect x="52" y="69" width="16" height="3.6" rx="1.5" fill="#1F2430" />
      {/* Honey-blonde royal updo bun */}
      <circle cx="60" cy="18" r="12" fill="#F5C754" stroke="#B5831F" strokeWidth="1.8" />
      <path d="M38 48 Q38 24 60 24 Q82 24 82 48 Z" fill="#F5C754" stroke="#B5831F" strokeWidth="1.6" />
      {/* Sky-blue satin headband */}
      <path d="M40 32 Q60 20 80 32" fill="none" stroke="#5EB8F5" strokeWidth="4.8" />
      {/* Face */}
      <ellipse cx="60" cy="48" rx="19" ry="20" fill="#FDE6D4" stroke="#C69C82" strokeWidth="1.5" />
      <ellipse cx="52" cy="49" rx="3.8" ry="4.5" fill="#3283C9" />
      <ellipse cx="68" cy="49" rx="3.8" ry="4.5" fill="#3283C9" />
      <circle cx="53.5" cy="47.2" r="1.2" fill="#FFFFFF" />
      <circle cx="69.5" cy="47.2" r="1.2" fill="#FFFFFF" />
      <path d="M55 59 Q60 63 65 59" stroke="#C9647A" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M96 42 L98 48 L104 50 L98 52 L96 58 L94 52 L88 50 L94 48 Z" fill="#E6F8FF" className="animate-twinkle" style={C} />
    </g>
  );
}

function Belle() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Golden tiered off-shoulder ballgown */}
      <path d="M44 78 L76 78 L98 122 Q60 130 22 122 Z" fill="#FFD147" stroke="#A67414" strokeWidth="2.1" />
      <path d="M32 98 Q46 110 60 98 Q74 110 88 98" fill="none" stroke="#F59E0B" strokeWidth="3" />
      <path d="M40 78 Q60 88 80 78 L78 86 Q60 94 42 86 Z" fill="#FFE680" stroke="#A67414" strokeWidth="1.5" />
      {/* Enchanted glowing crimson rose */}
      <g transform="translate(92 84)">
        <circle cx="0" cy="0" r="11" fill="#FF4D6D" opacity="0.28" className="animate-twinkle" />
        <path d="M0 4 V16" stroke="#2D7A47" strokeWidth="2.2" />
        <circle cx="0" cy="0" r="5.5" fill="#D91E3B" stroke="#7A0B1C" strokeWidth="1.3" />
      </g>
      {/* Rich chestnut half-up hair */}
      <path d="M35 60 Q32 22 60 20 Q88 22 85 60 L78 72 L42 72 Z" fill="#63351F" stroke="#361A0D" strokeWidth="1.8" />
      <circle cx="60" cy="18" r="9" fill="#63351F" stroke="#361A0D" strokeWidth="1.6" />
      <path d="M48 24 Q60 18 72 24" stroke="#FFD147" strokeWidth="3.5" fill="none" />
      <ellipse cx="60" cy="48" rx="19" ry="20" fill="#FCE2CD" stroke="#C0947A" strokeWidth="1.5" />
      <ellipse cx="52" cy="49" rx="3.8" ry="4.5" fill="#5A361F" />
      <ellipse cx="68" cy="49" rx="3.8" ry="4.5" fill="#5A361F" />
      <circle cx="53.5" cy="47.2" r="1.2" fill="#FFFFFF" />
      <circle cx="69.5" cy="47.2" r="1.2" fill="#FFFFFF" />
      <path d="M55 59 Q60 63 65 59" stroke="#B8555F" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Ariel() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Sweeping vibrant crimson-red hair */}
      <path d="M30 62 Q22 24 58 18 Q92 20 88 64 Q86 84 96 92 Q74 92 66 76 L34 78 Z" fill="#DF2438" stroke="#7A0B1A" strokeWidth="2.1" />
      {/* Shimmering emerald-teal mermaid tail */}
      <path d="M48 92 L72 92 Q76 116 96 116 L104 102 L112 118 L92 126 Q42 126 48 92 Z" fill="#18A89A" stroke="#0C5E56" strokeWidth="2.1" strokeLinejoin="round" />
      {/* Subtle mermaid scales */}
      <path d="M54 100 q4 4 8 0 m4 0 q4 4 8 0 M56 110 q4 4 8 0 m4 0 q4 4 8 0" stroke="#7CEEE0" strokeWidth="1.5" fill="none" />
      {/* Belly & lavender shell top */}
      <path d="M48 74 H72 L70 94 H50 Z" fill="#FCE0CC" />
      <ellipse cx="53" cy="80" rx="8" ry="6.5" fill="#9B66D9" stroke="#4F2B78" strokeWidth="1.6" />
      <ellipse cx="67" cy="80" rx="8" ry="6.5" fill="#9B66D9" stroke="#4F2B78" strokeWidth="1.6" />
      {/* Face */}
      <ellipse cx="60" cy="48" rx="19" ry="20" fill="#FCE0CC" stroke="#BD9078" strokeWidth="1.5" />
      <path d="M40 44 Q46 16 74 26 Q82 32 82 44 Q68 30 50 38 Z" fill="#E8283C" stroke="#7A0B1A" strokeWidth="1.6" />
      <ellipse cx="52" cy="49" rx="4" ry="4.8" fill="#2A94C4" />
      <ellipse cx="68" cy="49" rx="4" ry="4.8" fill="#2A94C4" />
      <circle cx="53.5" cy="47" r="1.4" fill="#FFFFFF" />
      <circle cx="69.5" cy="47" r="1.4" fill="#FFFFFF" />
      <path d="M54 59 Q60 64 66 59" stroke="#B84B59" strokeWidth="1.9" fill="none" strokeLinecap="round" />
      {/* Floating pearl bubbles */}
      <circle cx="24" cy="42" r="4.5" fill="#DFFBFF" opacity="0.7" stroke="#6ACCE0" strokeWidth="1.2" className="bubble-up" />
      <circle cx="96" cy="48" r="3.5" fill="#DFFBFF" opacity="0.7" stroke="#6ACCE0" strokeWidth="1.2" className="bubble-up" />
    </g>
  );
}

function Dracula() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* High flared crimson-lined velvet collar */}
      <path d="M24 60 L44 76 L76 76 L96 60 L92 122 L28 122 Z" fill="#1C101E" stroke="#08030A" strokeWidth="2.3" />
      <path d="M30 64 L46 78 L74 78 L90 64 L82 96 L38 96 Z" fill="#8C1830" />
      {/* Tuxedo vest & gold medallion */}
      <path d="M46 76 L74 76 L72 118 L48 118 Z" fill="#F2EAF0" stroke="#1C101E" strokeWidth="1.6" />
      <circle cx="60" cy="84" r="5" fill="#E6B83E" stroke="#6E4C0B" strokeWidth="1.4" />
      {/* Face */}
      <ellipse cx="60" cy="48" rx="20" ry="23" fill="#EFE4F2" stroke="#5A4566" strokeWidth="1.8" />
      {/* Classic widow's peak */}
      <path d="M36 48 Q38 18 60 18 Q82 18 84 48 L74 36 L60 44 L46 36 Z" fill="#1A1224" stroke="#08030A" strokeWidth="1.8" />
      {/* Crimson eyes & cute tiny fangs */}
      <path d="M46 47 L56 50 L47 52 Z" fill="#E62445" />
      <path d="M74 47 L64 50 L73 52 Z" fill="#E62445" />
      <path d="M52 62 Q60 66 68 62" stroke="#3D1F30" strokeWidth="1.8" fill="none" />
      <path d="M55 63 L56.5 67 L58 63 M62 63 L63.5 67 L65 63" fill="#FFFFFF" />
    </g>
  );
}

function Sherlock() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Tan trench coat & burgundy scarf */}
      <path d="M36 74 L84 74 L92 122 L28 122 Z" fill="#C49A62" stroke="#5E4020" strokeWidth="2.2" />
      <path d="M46 74 L60 92 L74 74 Z" fill="#8C2434" />
      {/* Face */}
      <ellipse cx="60" cy="50" rx="20" ry="22" fill="#FDE0C6" stroke="#BA9070" strokeWidth="1.7" />
      {/* Classic deerstalker cap */}
      <path d="M34 40 Q38 16 60 16 Q82 16 86 40 Z" fill="#8F6B40" stroke="#4D351A" strokeWidth="2.2" />
      <path d="M28 40 Q60 32 92 40 Q60 46 28 40 Z" fill="#6E502C" stroke="#4D351A" strokeWidth="1.8" />
      <path d="M44 26 H76 M60 16 V36" stroke="#5A3F20" strokeWidth="1.5" opacity="0.65" />
      <circle cx="52" cy="51" r="3.2" fill="#2A2118" />
      <circle cx="68" cy="51" r="3.2" fill="#2A2118" />
      <path d="M54 62 Q60 65 66 62" stroke="#7A4C34" strokeWidth="1.8" fill="none" />
      {/* Oversized brass magnifying glass */}
      <g transform="translate(88 78) rotate(-25)">
        <line x1="0" y1="14" x2="0" y2="34" stroke="#5E3A1C" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="0" cy="0" r="14" fill="#CBEAFF" opacity="0.55" stroke="#D4A438" strokeWidth="4" />
        <path d="M-6 -6 Q-2 -9 4 -5" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Astronaut() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Backpack & spacesuit */}
      <rect x="28" y="72" width="64" height="40" rx="14" fill="#CFD8E3" stroke="#4B5563" strokeWidth="2" />
      <path d="M38 78 L82 78 L86 118 L34 118 Z" fill="#F1F5F9" stroke="#4B5563" strokeWidth="2.2" />
      <rect x="48" y="88" width="24" height="14" rx="3" fill="#334155" />
      <circle cx="54" cy="95" r="2.5" fill="#F97316" />
      <circle cx="60" cy="95" r="2.5" fill="#38BDF8" />
      <circle cx="66" cy="95" r="2.5" fill="#4ADE80" />
      {/* Chunky round helmet */}
      <circle cx="60" cy="48" r="28" fill="#F8FAFC" stroke="#4B5563" strokeWidth="2.4" />
      {/* Reflective golden visor */}
      <ellipse cx="60" cy="50" rx="20" ry="16" fill="#E6A82E" stroke="#7A520B" strokeWidth="2" />
      <path d="M46 44 Q54 36 68 42" stroke="#FFF6C4" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity="0.85" />
      {/* Waving glove */}
      <g className="wave" style={{ transformOrigin: '82px 84px' }}>
        <circle cx="96" cy="72" r="8" fill="#E2E8F0" stroke="#4B5563" strokeWidth="2" />
      </g>
    </g>
  );
}

function CyberDroid() {
  return (
    <g transform="translate(8 6) scale(1.54)">
      <path d="M34 78 L86 78 L82 118 L38 118 Z" fill="#18123B" stroke="#00F0D0" strokeWidth="2.2" />
      <circle cx="60" cy="96" r="8" fill="#FF2BD6" className="animate-twinkle" />
      {/* Cat-ear cyber antennas */}
      <path d="M34 38 L28 16 L48 28 Z M86 38 L92 16 L72 28 Z" fill="#1F184D" stroke="#00F0D0" strokeWidth="2.2" />
      <rect x="30" y="28" width="60" height="46" rx="18" fill="#231B54" stroke="#00F0D0" strokeWidth="2.4" />
      <rect x="39" y="38" width="42" height="24" rx="9" fill="#0A0621" stroke="#FF2BD6" strokeWidth="1.6" />
      <rect x="46" y="45" width="8" height="10" rx="4" fill="#00F0D0" className="animate-twinkle" />
      <rect x="66" y="45" width="8" height="10" rx="4" fill="#00F0D0" className="animate-twinkle" />
      <path d="M53 58 Q60 61 67 58" stroke="#FF2BD6" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </g>
  );
}

function TRex() {
  return (
    <g transform="translate(6 8) scale(1.54)">
      {/* Thick sweeping tail */}
      <path d="M40 94 Q10 92 14 76 Q26 84 44 82 Z" fill="#4BA84B" stroke="#245924" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Dorsal spikes */}
      <path d="M48 24 L42 16 L54 20 M38 40 L30 36 L40 48 M34 62 L24 62 L36 72" fill="#F59E0B" stroke="#854D0E" strokeWidth="1.4" />
      {/* Body & cream tummy */}
      <ellipse cx="56" cy="84" rx="22" ry="28" fill="#5CC45A" stroke="#245924" strokeWidth="2.4" />
      <ellipse cx="64" cy="86" rx="12" ry="20" fill="#E9F9C8" />
      {/* Cute boxy T-Rex snout */}
      <path d="M38 38 Q38 18 68 18 Q98 18 98 38 Q98 54 74 56 L42 54 Z" fill="#5CC45A" stroke="#245924" strokeWidth="2.4" />
      <circle cx="66" cy="34" r="4.5" fill="#1E291E" />
      <circle cx="67.5" cy="32.5" r="1.6" fill="#FFFFFF" />
      <circle cx="90" cy="34" r="2" fill="#245924" />
      {/* Grin & tiny cute teeth */}
      <path d="M64 46 Q82 52 96 44" stroke="#245924" strokeWidth="2.2" fill="none" />
      <path d="M72 47 L74 52 L77 48 M82 47 L84 51 L87 46" fill="#FFFFFF" />
      {/* Stubby arms */}
      <path d="M72 78 L86 76" stroke="#4BA84B" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function Triceratops() {
  return (
    <g transform="translate(6 10) scale(1.54)">
      {/* Scalloped head frill */}
      <path d="M26 56 Q20 20 56 18 Q84 20 82 56 Z" fill="#3BA6B5" stroke="#184C54" strokeWidth="2.4" />
      {/* Body */}
      <ellipse cx="56" cy="84" rx="26" ry="22" fill="#4EC0CC" stroke="#184C54" strokeWidth="2.4" />
      <circle cx="66" cy="54" r="22" fill="#4EC0CC" stroke="#184C54" strokeWidth="2.4" />
      {/* Three cute ivory horns */}
      <path d="M48 38 L42 18 L56 36 Z M70 36 L78 16 L80 38 Z M82 52 L96 48 L84 60 Z" fill="#FFF7DC" stroke="#8C6D3F" strokeWidth="1.6" />
      <circle cx="60" cy="54" r="3.5" fill="#182B2E" />
      <circle cx="76" cy="54" r="3.5" fill="#182B2E" />
      <ellipse cx="52" cy="60" rx="4" ry="2.2" fill="#FF9BB0" opacity="0.7" />
      <ellipse cx="82" cy="60" rx="4" ry="2.2" fill="#FF9BB0" opacity="0.7" />
    </g>
  );
}

function SantaClaus() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Velvet crimson coat & black belt */}
      <path d="M30 82 Q60 66 90 82 L94 122 L26 122 Z" fill="#D12636" stroke="#6E0F1A" strokeWidth="2.2" />
      <rect x="28" y="102" width="64" height="10" fill="#231D22" />
      <rect x="52" y="100" width="16" height="14" rx="2.5" fill="#FFD447" stroke="#7A520B" strokeWidth="1.8" />
      {/* Plush white coat trim */}
      <path d="M56 76 H64 V122 H56 Z" fill="#FFFFFF" />
      {/* Head & big fluffy beard */}
      <circle cx="60" cy="48" r="22" fill="#FDE0C8" stroke="#BA8E74" strokeWidth="1.8" />
      <path d="M34 52 Q32 88 60 92 Q88 88 86 52 Q72 64 60 58 Q48 64 34 52 Z" fill="#FFFFFF" stroke="#B8C2CC" strokeWidth="1.8" />
      {/* Twinkling eyes & round gold spectacles */}
      <circle cx="51" cy="45" r="2.8" fill="#1E3A5F" />
      <circle cx="69" cy="45" r="2.8" fill="#1E3A5F" />
      <g fill="none" stroke="#D4A438" strokeWidth="1.8">
        <circle cx="51" cy="45" r="7" />
        <circle cx="69" cy="45" r="7" />
        <path d="M58 45 H62" />
      </g>
      <circle cx="60" cy="52" r="4.8" fill="#F28585" />
      {/* Curled white mustache */}
      <path d="M60 56 Q48 52 44 62 Q52 64 60 58 Q68 64 76 62 Q72 52 60 56 Z" fill="#FFFFFF" stroke="#B8C2CC" strokeWidth="1.2" />
      {/* Santa hat */}
      <path d="M36 34 Q48 6 92 22 Q98 32 94 38 Q78 24 66 36 Z" fill="#D12636" stroke="#6E0F1A" strokeWidth="2" />
      <circle cx="96" cy="36" r="7" fill="#FFFFFF" stroke="#B8C2CC" strokeWidth="1.6" />
      <rect x="33" y="30" width="54" height="10" rx="5" fill="#FFFFFF" stroke="#B8C2CC" strokeWidth="1.6" />
    </g>
  );
}

function Reindeer() {
  return (
    <g transform="translate(8 6) scale(1.54)">
      {/* Antlers */}
      <path d="M44 34 L34 12 M38 22 L28 18 M76 34 L86 12 M82 22 L92 18" stroke="#6E4425" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      {/* Body & festive scarf */}
      <ellipse cx="60" cy="92" rx="24" ry="26" fill="#A66B3F" stroke="#5A3418" strokeWidth="2.2" />
      <path d="M40 76 Q60 88 80 76 L78 86 Q60 96 42 86 Z" fill="#D62839" stroke="#6E0F1A" strokeWidth="1.6" />
      <path d="M66 84 L72 106 L62 108 L59 86 Z" fill="#2E7D4F" stroke="#18472B" strokeWidth="1.5" />
      {/* Ears & head */}
      <ellipse cx="34" cy="44" rx="11" ry="6" transform="rotate(-24 34 44)" fill="#A66B3F" stroke="#5A3418" strokeWidth="2" />
      <ellipse cx="86" cy="44" rx="11" ry="6" transform="rotate(24 86 44)" fill="#A66B3F" stroke="#5A3418" strokeWidth="2" />
      <ellipse cx="60" cy="52" rx="24" ry="22" fill="#B57647" stroke="#5A3418" strokeWidth="2.2" />
      <ellipse cx="60" cy="60" rx="14" ry="10" fill="#E6C39E" />
      <circle cx="50" cy="46" r="3.5" fill="#231914" />
      <circle cx="70" cy="46" r="3.5" fill="#231914" />
      {/* Glowing Rudolph ruby nose! */}
      <g style={C}>
        <circle cx="60" cy="59" r="10" fill="#FF3B47" opacity="0.38" className="animate-twinkle" />
        <circle cx="60" cy="59" r="5.5" fill="#E61E2A" stroke="#7A0B12" strokeWidth="1.4" />
      </g>
    </g>
  );
}

function PlushTeddy() {
  return (
    <g transform="translate(8 6) scale(1.54)">
      {/* Plush round ears */}
      <circle cx="34" cy="30" r="13" fill="#C98A54" stroke="#5E3A1E" strokeWidth="2.2" />
      <circle cx="34" cy="30" r="6.5" fill="#F2D0AA" />
      <circle cx="86" cy="30" r="13" fill="#C98A54" stroke="#5E3A1E" strokeWidth="2.2" />
      <circle cx="86" cy="30" r="6.5" fill="#F2D0AA" />
      {/* Body & stitched heart patch */}
      <ellipse cx="60" cy="94" rx="25" ry="24" fill="#C98A54" stroke="#5E3A1E" strokeWidth="2.2" />
      <ellipse cx="60" cy="96" rx="15" ry="14" fill="#F2D0AA" />
      <path d="M60 102 C54 96 52 92 56 89 C58 87 60 90 60 91 C60 90 62 87 64 89 C68 92 66 96 60 102 Z" fill="#E04F6E" />
      {/* Satin bowtie */}
      <g transform="translate(60 76)" fill="#B82A46" stroke="#5E1020" strokeWidth="1.4">
        <path d="M0 0 L-11 -6 L-11 6 Z M0 0 L11 -6 L11 6 Z" />
        <circle r="3.5" />
      </g>
      {/* Head */}
      <ellipse cx="60" cy="50" rx="27" ry="24" fill="#D49660" stroke="#5E3A1E" strokeWidth="2.4" />
      <ellipse cx="60" cy="57" rx="11" ry="8" fill="#F2D0AA" />
      <circle cx="48" cy="48" r="3.5" fill="#2B1C14" />
      <circle cx="72" cy="48" r="3.5" fill="#2B1C14" />
      <ellipse cx="60" cy="54" rx="4.5" ry="3.2" fill="#3B2316" />
      <path d="M55 60 Q60 64 65 60" stroke="#5E3A1E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </g>
  );
}

function SakuraSpirit() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Odango hair buns */}
      <circle cx="38" cy="28" r="10" fill="#261B2E" stroke="#100A14" strokeWidth="1.6" />
      <circle cx="82" cy="28" r="10" fill="#261B2E" stroke="#100A14" strokeWidth="1.6" />
      {/* Pink sakura kimono */}
      <path d="M36 74 L84 74 L92 122 L28 122 Z" fill="#FFB3CE" stroke="#8C3355" strokeWidth="2.1" />
      <path d="M44 74 L60 92 L76 74" fill="none" stroke="#FFF0F5" strokeWidth="5" />
      <rect x="40" y="92" width="40" height="12" fill="#C9375F" stroke="#6E1830" strokeWidth="1.4" />
      {/* Folding paper fan */}
      <path d="M84 96 L108 78 A28 28 0 0 1 112 104 Z" fill="#FFF0F6" stroke="#C9375F" strokeWidth="1.6" />
      <ellipse cx="60" cy="48" rx="20" ry="21" fill="#FDE4D6" stroke="#C29682" strokeWidth="1.5" />
      <path d="M36 44 Q42 18 60 20 Q78 18 84 44 Q70 30 60 36 Q50 30 36 44 Z" fill="#261B2E" />
      {/* Sakura kanzashi hairpin */}
      <circle cx="42" cy="30" r="5" fill="#FF6B9E" stroke="#FFFFFF" strokeWidth="1.4" />
      <ellipse cx="52" cy="49" rx="3.8" ry="4.5" fill="#3B2336" />
      <ellipse cx="68" cy="49" rx="3.8" ry="4.5" fill="#3B2336" />
      <path d="M55 60 Q60 63 65 60" stroke="#C94B6D" strokeWidth="1.8" fill="none" />
    </g>
  );
}

function IdolStar() {
  return (
    <g transform="translate(8 4) scale(1.56)">
      {/* Gradient twin-tails */}
      <path d="M38 42 Q12 52 16 96 Q28 102 36 82 Z" fill="#7DF3FF" stroke="#2D2B6B" strokeWidth="1.8" />
      <path d="M82 42 Q108 52 104 96 Q92 102 84 82 Z" fill="#FF7DBA" stroke="#5A1E5A" strokeWidth="1.8" />
      {/* Starlight stage dress */}
      <path d="M44 76 L76 76 L88 118 Q60 124 32 118 Z" fill="#4A2E9E" stroke="#21124D" strokeWidth="2.1" />
      <path d="M52 76 L60 88 L68 76" fill="#FFE45E" />
      {/* Star microphone */}
      <path d="M88 94 L98 76" stroke="#2D2345" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="100" cy="72" r="6" fill="#FF7DBA" stroke="#FFFFFF" strokeWidth="1.6" />
      <ellipse cx="60" cy="48" rx="19" ry="20" fill="#FDE5D8" stroke="#C29688" strokeWidth="1.5" />
      <path d="M36 44 Q42 18 60 20 Q78 18 84 44 Q68 30 60 36 Q50 30 36 44 Z" fill="#FF7DBA" />
      <circle cx="44" cy="30" r="4.5" fill="#FFE45E" />
      <ellipse cx="52" cy="49" rx="4" ry="5" fill="#4A2E9E" />
      <ellipse cx="68" cy="49" rx="4" ry="5" fill="#4A2E9E" />
      <circle cx="53.5" cy="47" r="1.5" fill="#FFFFFF" />
      <circle cx="69.5" cy="47" r="1.5" fill="#FFFFFF" />
      <path d="M55 59 Q60 64 65 59" stroke="#C94B7A" strokeWidth="1.9" fill="none" />
    </g>
  );
}

function ChatTabby() {
  return (
    <g transform="translate(8 6) scale(1.54)">
      {/* Perky tabby ears */}
      <path d="M32 48 L28 18 L52 34 Z M88 48 L92 18 L68 34 Z" fill="#F79D4C" stroke="#5A3318" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M35 42 L34 26 L46 35 Z M85 42 L86 26 L74 35 Z" fill="#FFC4D6" />
      {/* Body & collar */}
      <ellipse cx="60" cy="96" rx="22" ry="20" fill="#F79D4C" stroke="#5A3318" strokeWidth="2.2" />
      <ellipse cx="60" cy="98" rx="12" ry="12" fill="#FFF0DB" />
      <path d="M40 78 Q60 88 80 78" stroke="#8B4FC9" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="84" r="4.5" fill="#FFE066" stroke="#5A3318" strokeWidth="1.4" />
      {/* Head */}
      <ellipse cx="60" cy="54" rx="28" ry="23" fill="#FFA857" stroke="#5A3318" strokeWidth="2.5" />
      {/* Forehead M tabby stripes */}
      <path d="M52 34 L54 42 M60 32 V42 M68 34 L66 42" stroke="#C45E1A" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="47" cy="56" rx="4.5" ry="5.5" fill="#2A5E56" />
      <ellipse cx="73" cy="56" rx="4.5" ry="5.5" fill="#2A5E56" />
      <circle cx="48.5" cy="54" r="1.6" fill="#FFFFFF" />
      <circle cx="74.5" cy="54" r="1.6" fill="#FFFFFF" />
      <path d="M54 63 Q60 67 66 63" stroke="#5A3318" strokeWidth="2" fill="none" />
      <path d="M20 56 H32 M20 64 H32 M88 56 H100 M88 64 H100" stroke="#5A3318" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  );
}

function BarbieDoll({ uid }) {
  const gownId = `bgown-${uid}`;
  const hairId = `bhair-${uid}`;
  return (
    <g transform="translate(8 2) scale(1.56)">
      <defs>
        <linearGradient id={gownId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff7ab8" />
          <stop offset="55%" stopColor="#f23b91" />
          <stop offset="100%" stopColor="#c92272" />
        </linearGradient>
        <linearGradient id={hairId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0a6" />
          <stop offset="55%" stopColor="#f6cc68" />
          <stop offset="100%" stopColor="#d99f3c" />
        </linearGradient>
      </defs>
      {/* Flowing golden wavy hair (back layer) */}
      <path d="M32 88 Q22 64 29 36 Q35 12 60 12 Q85 12 91 36 Q98 64 88 88 Q82 98 76 92 Q78 72 72 58 H48 Q42 72 44 92 Q38 98 32 88 Z" fill={`url(#${hairId})`} stroke="#b87d28" strokeWidth="1.8" />
      {/* Glamorous silk rose-pink ballgown */}
      <path d="M46 70 L74 70 L94 122 Q60 129 26 122 Z" fill={`url(#${gownId})`} stroke="#8f1852" strokeWidth="2" strokeLinejoin="round" />
      {/* Tulle overskirt shimmer lines */}
      <path d="M48 76 Q60 88 72 76" fill="none" stroke="#ffd8eb" strokeWidth="2" opacity="0.85" />
      <path d="M52 74 Q60 98 38 122 M60 74 V124 M68 74 Q60 98 82 122" fill="none" stroke="#ffc1df" strokeWidth="1.4" opacity="0.65" />
      {/* Delicate gold waist belt & bow */}
      <path d="M45 73 Q60 78 75 73" fill="none" stroke="#ffe18c" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M60 76 L51 70 L53 81 Z M60 76 L69 70 L67 81 Z" fill="#ffb8da" stroke="#a61e60" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="60" cy="76" r="3" fill="#ffe18c" />
      {/* Graceful arms */}
      <path d="M45 73 Q34 84 36 96" fill="none" stroke="#f9d8c6" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M75 73 Q88 79 94 67" fill="none" stroke="#f9d8c6" strokeWidth="5.5" strokeLinecap="round" />
      {/* Mini pink quilted clutch purse */}
      <rect x="25" y="92" width="16" height="12" rx="3" fill="#ff9ac9" stroke="#9e1c5c" strokeWidth="1.5" />
      <path d="M26 95 L33 100 L40 95" fill="none" stroke="#fff" strokeWidth="1.2" />
      <circle cx="33" cy="99" r="1.4" fill="#ffe18c" />
      {/* Neck & face */}
      <rect x="56" y="61" width="8" height="10" rx="3" fill="#f5cfba" />
      <ellipse cx="60" cy="44" rx="18" ry="20" fill="#fde3d3" stroke="#c89b82" strokeWidth="1.5" />
      {/* Soft side-swept blonde bangs */}
      <path d="M40 42 Q44 18 62 19 Q79 20 80 42 Q71 27 59 31 Q48 28 40 42 Z" fill={`url(#${hairId})`} stroke="#b87d28" strokeWidth="1.4" />
      {/* Pearl & rose-gold headband */}
      <path d="M43 32 Q60 22 77 32" fill="none" stroke="#ffe18c" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="51" cy="27.5" r="2.2" fill="#fff7fb" />
      <circle cx="60" cy="25.8" r="2.8" fill="#ffb8da" stroke="#ffe18c" strokeWidth="1" />
      <circle cx="69" cy="27.5" r="2.2" fill="#fff7fb" />
      {/* Sparkling sapphire-blue eyes */}
      <ellipse cx="52.5" cy="45" rx="4.2" ry="5" fill="#2e5999" />
      <ellipse cx="67.5" cy="45" rx="4.2" ry="5" fill="#2e5999" />
      <circle cx="52.5" cy="45.6" r="2.2" fill="#182b4d" />
      <circle cx="67.5" cy="45.6" r="2.2" fill="#182b4d" />
      <circle cx="54" cy="43" r="1.5" fill="#fff" />
      <circle cx="69" cy="43" r="1.5" fill="#fff" />
      {/* Lashes */}
      <path d="M48 41 Q52 38.5 57 41.5 M63 41.5 Q68 38.5 72 41" fill="none" stroke="#3b2630" strokeWidth="1.5" strokeLinecap="round" />
      {/* Rosy blush & sweet smile */}
      <ellipse cx="46" cy="52" rx="3.8" ry="2" fill="#ff82b8" opacity="0.5" />
      <ellipse cx="74" cy="52" rx="3.8" ry="2" fill="#ff82b8" opacity="0.5" />
      <path d="M55 56 Q60 60.5 65 56" fill="none" stroke="#d94480" strokeWidth="2" strokeLinecap="round" />
      {/* Floating champagne star sparkle */}
      <g className="animate-twinkle">
        <path d="M98 44 L100 50 L106 52 L100 54 L98 60 L96 54 L90 52 L96 50 Z" fill="#fff3b8" />
      </g>
    </g>
  );
}

const CUSTOM_RENDERERS = {
  doom: Doom,
  doombot: Doombot,
  emerald_sentinel: EmeraldSentinel,
  spider: SpiderMan,
  miles: Miles,
  iron: IronHero,
  elsa: Elsa,
  anna: Anna,
  olaf: Olaf,
  harry: Harry,
  hermione: Hermione,
  ron: Ron,
  hedwig: Hedwig,
  kitty: HelloKitty,
  melody: MelodyBunny,
  cinnamon: CinnamonPup,
  snowwhite: SnowWhite,
  cinderella: Cinderella,
  belle: Belle,
  ariel: Ariel,
  dracula: Dracula,
  sherlock: Sherlock,
  astronaut: Astronaut,
  cyberdroid: CyberDroid,
  trex: TRex,
  triceratops: Triceratops,
  santa: SantaClaus,
  reindeer: Reindeer,
  teddy: PlushTeddy,
  sakura_spirit: SakuraSpirit,
  idol_star: IdolStar,
  tabby_chat: ChatTabby,
  barbie: BarbieDoll,
};

export function CustomArt({ name, uid }) {
  const Comp = CUSTOM_RENDERERS[name];
  if (!Comp) return null;
  return <Comp uid={uid} />;
}
