// Bespoke theme-specific characters + cute chibi builder fallback for remaining worlds.
import { useState, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CustomArt } from './customCharacters';

const LINE = '#4a2f45';
const O = { stroke: LINE, strokeWidth: 3.5, strokeLinejoin: 'round', strokeLinecap: 'round' };

const Eyes = ({ y = 108, gap = 27, iris }) => (
  <g className="blink">{[-gap, gap].map((d) => <g key={d}><ellipse cx={100 + d} cy={y} rx="11.5" ry="14" fill="#2b1c33" /><ellipse cx={100 + d} cy={y + 5} rx="7" ry="6" fill={iris} opacity=".85" /><circle cx={104 + d} cy={y - 6} r="4.8" fill="#fff" /><circle cx={96 + d} cy={y + 5} r="2.2" fill="#fff" /></g>)}</g>
);
const Face = ({ y = 108, iris, beak, muzzle }) => (
  <g>
    <Eyes y={y} iris={iris} />
    <g fill="#ff7d9c" opacity=".55"><ellipse cx="54" cy={y + 17} rx="11" ry="7" /><ellipse cx="146" cy={y + 17} rx="11" ry="7" /></g>
    {beak ? <path d={`M90 ${y + 13}h20l-10 13Z`} fill={beak} {...O} /> : <>{muzzle && <path d={`M95 ${y + 13}h10l-5 6Z`} fill={muzzle} />}<path d={`M88 ${y + 21}q6 8 12 0 6 8 12 0`} fill="none" {...O} strokeWidth="3" /></>}
  </g>
);

// Ears, horns and other things that sit behind the head.
const EARS = {
  cat: (c, i) => <g><path d="M38 82 36 22 86 52ZM162 82l2-60-50 30Z" fill={c} {...O} /><path d="M46 62 45 36l22 15ZM154 62l1-26-22 15Z" fill={i} /></g>,
  fox: (c, i) => <g><path d="M36 86 24 14l66 38ZM164 86l12-72-66 38Z" fill={c} {...O} /><path d="M45 62 37 31l30 19ZM155 62l8-31-30 19Z" fill={i} /></g>,
  bear: (c, i) => <g>{[48, 152].map((x) => <g key={x}><circle cx={x} cy="56" r="25" fill={c} {...O} /><circle cx={x} cy="56" r="12" fill={i} /></g>)}</g>,
  bunny: (c, i) => <g>{[[72, -10], [128, 10]].map(([x, r]) => <g key={x} transform={`rotate(${r} ${x} 60)`}><ellipse cx={x} cy="30" rx="17" ry="48" fill={c} {...O} /><ellipse cx={x} cy="32" rx="8" ry="34" fill={i} /></g>)}</g>,
  dragon: (c, i) => <path d="M56 68 32 22l48 28ZM144 68l24-46-48 28ZM88 50l12-30 12 30Z" fill={i} {...O} />,
  unicorn: (c, i) => <g><path d="M46 80 40 34l38 24ZM154 80l6-46-38 24Z" fill={c} {...O} /><path d="M88 54 100 2l12 52Z" fill="#ffd45c" {...O} /></g>,
};

function Creature({ s }) {
  const { fur, belly = '#fff5ee', inner = '#ffb3c6', ears, spots, beak, iris = '#7a58c9', tail = true, wings } = s;
  return (
    <>
      {wings && <g className="flap" fill={wings} {...O}><path d="M58 158Q4 118 8 180q22-10 26 12 16-12 34 0ZM142 158q54-40 50 22-22-10-26 12-16-12-34 0Z" /></g>}
      {tail && <path className="sway" d="M138 196q54 6 40-52" fill="none" stroke={LINE} strokeWidth="24" strokeLinecap="round" />}
      {tail && <path className="sway" d="M138 196q54 6 40-52" fill="none" stroke={fur} strokeWidth="18" strokeLinecap="round" />}
      <path d="M62 214q-8-66 38-66t38 66Z" fill={fur} {...O} />
      <ellipse cx="100" cy="190" rx="24" ry="22" fill={belly} />
      <ellipse cx="76" cy="214" rx="19" ry="11" fill={fur} {...O} /><ellipse cx="124" cy="214" rx="19" ry="11" fill={fur} {...O} />
      <ellipse cx="68" cy="177" rx="11" ry="19" transform="rotate(30 68 177)" fill={fur} {...O} />
      <g className="wave" style={{ transformOrigin: '132px 170px' }}><ellipse cx="146" cy="160" rx="11" ry="21" transform="rotate(46 146 160)" fill={fur} {...O} /></g>
      {EARS[ears]?.(fur, inner)}
      <path d="M100 46c50 0 76 28 76 66s-30 58-76 58-76-20-76-58 26-66 76-66Z" fill={fur} {...O} />
      {spots === 'calico' && <><path d="M36 82q14-32 52-34 4 30-16 44T36 82Z" fill="#f4a64c" /><path d="M164 82q-10-28-40-34-6 24 8 36t32-2Z" fill="#6b4a55" /></>}
      {spots === 'mask' && <path d="M36 104q34-30 64 4 30-34 64-4-8 36-40 22-24 16-48 0-32 14-40-22Z" fill="#4d4a5e" />}
      {spots === 'face' && <path d="M100 82c14-20 54-10 52 24-2 30-28 46-52 46s-50-16-52-46c-2-34 38-44 52-24Z" fill={belly} />}
      {spots === 'stripes' && <path d="M88 48l4 20M100 46v24M112 48l-4 20" stroke="#c9702d" strokeWidth="7" strokeLinecap="round" />}
      <Face iris={iris} beak={beak} muzzle={beak ? null : '#ff7d9c'} />
    </>
  );
}

const HAIR = {
  bob: { back: 'M36 110C30 20 170 20 164 110l-2 40q-26 8-30-10H68q-4 18-30 10Z', front: 'M42 106C40 32 160 32 158 106q-20-8-30-40-24 30-86 40Z' },
  buns: { back: 'M40 100C36 24 164 24 160 100ZM34 58a24 24 0 1 1 30-30ZM166 58a24 24 0 1 0-30-30Z', front: 'M42 104C40 30 160 30 158 104q-30-6-58-48-20 40-58 48Z' },
  long: { back: 'M38 96C30 16 170 16 162 96q4 60 22 92-30 20-50-6H66q-20 26-50 6 18-32 22-92Z', front: 'M42 108C38 30 162 30 158 108q-14-40-48-54-20 36-68 54Z' },
  braids: { back: 'M40 100C36 24 164 24 160 100l8 14q14 14 0 28 14 14-2 30-18-10-10-28-10-16 0-28ZM40 100l-8 14q-14 14 0 28-14 14 2 30 18-10 10-28 10-16 0-28Z', front: 'M42 102C42 30 158 30 158 102q-28-12-58-46-28 36-58 46Z' },
  spike: { back: 'M36 108C24 58 52 46 52 46L48 22l30 14 18-24 16 24 32-14-4 28s36 16 22 62Z', front: 'M42 98C40 34 160 34 158 98l-22-26-6 20-22-30-14 26-16-22-10 26Z' },
  curls: { back: 'M46 120a26 26 0 0 1-16-42 28 28 0 0 1 22-40 30 30 0 0 1 48-14 30 30 0 0 1 48 14 28 28 0 0 1 22 40 26 26 0 0 1-16 42Z', front: 'M42 96q2-30 26-30 6-22 32-16 26-6 32 16 24 0 26 30-22-4-32-18-10 14-26 2-16 14-28 0-10 14-30 16Z' },
};
function Kid({ s }) {
  const { skin = '#ffdcc2', hair, style = 'bob', dress, trim = '#fff', iris = '#5a6fd0', wings, tail } = s;
  return (
    <>
      {wings && <g className="flap" fill={wings} opacity=".85" {...O}><ellipse cx="42" cy="160" rx="30" ry="44" transform="rotate(-30 42 160)" /><ellipse cx="158" cy="160" rx="30" ry="44" transform="rotate(30 158 160)" /></g>}
      <path d={HAIR[style].back} fill={hair} {...O} />
      {tail ? <path d="M78 164q-14 52 40 52 24 0 36-18l24 16-2-42-28 14q-22 18-30-22Z" fill={tail} {...O} />
        : <><path d="M80 214v-20M120 214v-20" stroke={LINE} strokeWidth="17" strokeLinecap="round" /><path d="M72 154 54 204q46 16 92 0l-18-50Z" fill={dress} {...O} /></>}
      {tail && <path d="M76 154h48l-6 26H82Z" fill={dress} {...O} />}
      <path d="m84 154 16 14 16-14Z" fill={trim} {...O} />
      <ellipse cx="68" cy="176" rx="9" ry="17" transform="rotate(32 68 176)" fill={skin} {...O} />
      <g className="wave" style={{ transformOrigin: '128px 168px' }}><ellipse cx="142" cy="160" rx="9" ry="19" transform="rotate(48 142 160)" fill={skin} {...O} /></g>
      <ellipse cx="100" cy="102" rx="60" ry="57" fill={skin} {...O} />
      <path d={HAIR[style].front} fill={hair} {...O} />
      <Face y={110} iris={iris} />
    </>
  );
}
function Bot({ s }) {
  const { fur = '#c9d6ea', inner = '#14283a', iris = '#4ff5dc' } = s;
  return (
    <>
      <path d="M100 52V24" {...O} strokeWidth="6" /><circle className="flicker" cx="100" cy="20" r="11" fill="#ff5d73" {...O} />
      <rect x="68" y="158" width="64" height="50" rx="20" fill={fur} {...O} /><circle cx="100" cy="182" r="9" fill={iris} />
      <path d="M80 208v8M120 208v8" {...O} strokeWidth="18" />
      <g className="wave" style={{ transformOrigin: '132px 174px' }}><path d="M132 176q26-4 30-28" fill="none" {...O} strokeWidth="13" /></g>
      <rect x="28" y="50" width="144" height="112" rx="46" fill={fur} {...O} />
      <rect x="45" y="70" width="110" height="74" rx="30" fill={inner} />
      <g className="blink" fill={iris}><ellipse cx="76" cy="102" rx="11" ry="14" /><ellipse cx="124" cy="102" rx="11" ry="14" /></g>
      <path d="M88 122q12 12 24 0" fill="none" stroke={iris} strokeWidth="5" strokeLinecap="round" />
    </>
  );
}
function Puff({ s }) {
  const { fur = '#fff', iris = '#5a8fd0', sprout } = s;
  return (
    <>
      {sprout && <path d="M100 50q-8-40 34-38-2 34-34 38ZM100 50q-4-28-32-26 4 24 32 26Z" fill={sprout} {...O} />}
      <ellipse cx="72" cy="212" rx="18" ry="10" fill={fur} {...O} /><ellipse cx="128" cy="212" rx="18" ry="10" fill={fur} {...O} />
      <g className="wave" style={{ transformOrigin: '162px 150px' }}><ellipse cx="174" cy="136" rx="11" ry="22" transform="rotate(38 174 136)" fill={fur} {...O} /></g>
      <path d="M100 48c56 0 74 54 74 100 0 40-22 64-74 64s-74-24-74-64c0-46 18-100 74-100Z" fill={fur} {...O} />
      <Face y={120} iris={iris} />
    </>
  );
}

function Santa() {
  return (
    <>
      <ellipse cx="78" cy="213" rx="20" ry="11" fill="#3a2a38" {...O} /><ellipse cx="122" cy="213" rx="20" ry="11" fill="#3a2a38" {...O} />
      <path d="M58 214q-6-70 42-70t42 70Z" fill="#d63a48" {...O} /><path d="M60 192h80" stroke="#3a2a38" strokeWidth="13" /><rect x="90" y="184" width="20" height="17" rx="3" fill="#ffd45c" {...O} />
      <g className="wave" style={{ transformOrigin: '132px 170px' }}><ellipse cx="148" cy="160" rx="11" ry="21" transform="rotate(48 148 160)" fill="#d63a48" {...O} /><circle cx="162" cy="146" r="10" fill="#fff" {...O} /></g>
      <circle cx="100" cy="102" r="54" fill="#ffd9c2" {...O} />
      <path d="M46 108q-4 70 54 72t54-72q-22 26-54 14-32 12-54-14Z" fill="#fff" {...O} />
      <Eyes y={96} gap={21} iris="#3f7fb8" />
      <circle cx="100" cy="116" r="9" fill="#ff9a9a" /><path d="M100 126q-20-10-32 6 20 12 32-6 12 18 32 6-12-16-32-6Z" fill="#fff" {...O} />
      {HATS.santa}
    </>
  );
}

function Snowman() {
  const snow = '#fbfeff';
  return (
    <>
      <g className="wave" style={{ transformOrigin: '138px 160px' }}><path d="M138 164l40-30m-14 11 0-18m4 15 18 0" stroke="#8a5a33" strokeWidth="6" strokeLinecap="round" fill="none" /></g>
      <path d="M62 164 24 142m16 9-2-17" stroke="#8a5a33" strokeWidth="6" strokeLinecap="round" fill="none" />
      <circle cx="100" cy="180" r="42" fill={snow} {...O} />
      <g fill="#4a2f45"><circle cx="100" cy="177" r="5" /><circle cx="100" cy="196" r="5" /></g>
      <circle cx="100" cy="102" r="56" fill={snow} {...O} />
      <Eyes y={100} gap={21} iris="#4a7fd0" />
      <g fill="#ff7d9c" opacity=".55"><ellipse cx="62" cy="118" rx="10" ry="6" /><ellipse cx="138" cy="118" rx="10" ry="6" /></g>
      <circle cx="100" cy="115" r="7" fill="#ff9a3d" {...O} />
      <path d="M86 130q14 12 28 0" fill="none" {...O} strokeWidth="3" />
      <g fill="#e4475b" {...O}><path d="M56 140q44 22 88 0v18q-44 24-88 0Z" /><path d="M122 158l6 36 18-5-8-35Z" /></g>
      <g {...O}><path d="M58 64q6-48 42-48t42 48Z" fill="#3f8f6b" /><rect x="52" y="54" width="96" height="16" rx="8" fill="#ffe29a" /><circle cx="100" cy="17" r="12" fill="#fff" /></g>
    </>
  );
}

const HATS = {
  crown: <path d="M72 56 68 22l18 14 14-22 14 22 18-14-4 34Z" fill="#ffd45c" {...O} />,
  ice: <g fill="#e6fbff" {...O}><path d="M70 58 76 28l10 18 14-38 14 38 10-18 6 30Z" /><circle cx="100" cy="44" r="6" fill="#8d7cf0" /></g>,
  witch: <g {...O}><path d="M58 56 118 0l24 56Z" fill="#4a3a78" /><ellipse cx="100" cy="58" rx="60" ry="10" fill="#4a3a78" /><path d="M72 46h62" stroke="#ffd45c" strokeWidth="8" /></g>,
  bow: <g fill="#ff6fa5" {...O} transform="translate(146 58) rotate(18)"><path d="M0 0c-14-22-34-18-30 2s20 14 30-2Zm0 0c14-22 34-18 30 2S10 16 0 0Z" /><circle r="8" /></g>,
  flower: <g transform="translate(148 62)" {...O}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-13" rx="9" ry="13" transform={`rotate(${a})`} fill="#ffb3d1" />)}<circle r="8" fill="#ffd45c" /></g>,
  santa: <g {...O}><path d="M58 60q20-56 76-42 28 12 28 40-28-28-46 2Z" fill="#e4475b" /><circle cx="162" cy="62" r="13" fill="#fff" /><rect x="52" y="52" width="92" height="17" rx="8" fill="#fff" /></g>,
  party: <g {...O}><path d="M78 56 100 2l22 54Z" fill="#7de0d0" /><path d="M86 38l30 10M94 20l14 6" stroke="#ff6fa5" strokeWidth="6" /><circle cx="100" cy="6" r="9" fill="#ffd45c" /></g>,
  beanie: <g {...O}><path d="M58 66q4-48 42-48t42 48Z" fill="#6f9cf0" /><rect x="54" y="56" width="92" height="16" rx="8" fill="#dfeaff" /><circle cx="100" cy="17" r="12" fill="#fff" /></g>,
  helmet: <g><circle cx="100" cy="104" r="86" fill="#bfeaff" opacity=".22" stroke="#eef6ff" strokeWidth="9" /><path d="M42 68q18-32 52-36" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" /></g>,
  tophat: <g {...O}><rect x="74" y="6" width="52" height="46" rx="5" fill="#33283f" /><ellipse cx="100" cy="54" rx="46" ry="8" fill="#33283f" /><path d="M75 40h50" stroke="#c9374f" strokeWidth="9" /></g>,
  sleuth: <g {...O}><path d="M54 62q4-42 46-42t46 42Z" fill="#b58a5a" /><path d="M40 62q60-16 120 0" fill="none" strokeWidth="11" stroke="#8d6840" /></g>,
  halo: <ellipse cx="100" cy="26" rx="38" ry="9" fill="none" stroke="#ffe27a" strokeWidth="8" />,
  goggles: <g {...O}><path d="M44 70q56-20 112 0" fill="none" stroke="#8a5a33" strokeWidth="10" /><circle cx="78" cy="62" r="17" fill="#8fe3ff" /><circle cx="122" cy="62" r="17" fill="#8fe3ff" /></g>,
  horns: <path d="M62 60 52 24l30 26ZM138 60l10-36-30 26Z" fill="#ffd45c" {...O} />,
};
const ITEMS = {
  scarf: (c) => <g fill={c} {...O}><path d="M62 160q38 20 76 0v16q-38 22-76 0Z" /><path d="M118 176l6 34 18-5-8-32Z" /></g>,
  apple: () => <g {...O}><path d="M52 184q-22-12-24 8 0 24 24 22 24 2 24-22-2-20-24-8Z" fill="#e4475b" /><path d="M52 184v-12q10-8 16-2" fill="none" /></g>,
  letter: () => <g transform="rotate(-8 100 190)" {...O}><rect x="74" y="175" width="52" height="34" rx="4" fill="#fffaf0" /><path d="m74 178 26 19 26-19" fill="none" /><circle cx="100" cy="196" r="7" fill="#ff5d85" stroke="none" /></g>,
  wand: () => <g><path d="M44 190 18 146" {...O} strokeWidth="7" /><path d="m18 126 5 13 13 5-13 5-5 13-5-13-13-5 13-5Z" fill="#ffd45c" {...O} strokeWidth="2.5" /></g>,
  cape: (c) => <path className="sway" d="M70 160 24 216q34-10 54 6l22-40Z" fill={c} {...O} />,
};

const c = (kind, fur, o) => ({ kind, fur, ...o });
const k = (hair, style, dress, o) => ({ kind: 'kid', hair, style, dress, ...o });
const bot = (fur, o) => ({ kind: 'bot', fur, ...o });
const puff = (fur, o) => ({ kind: 'puff', fur, ...o });
const x = (custom) => ({ kind: 'custom', custom });
const pal = (name, line, spec, quotes) => ({ name, line, spec, quotes: quotes || [line, 'Tap again for a secret!', 'Sent with care.'] });

export const CASTS = {
  ice: [
    pal('Elsa', 'Even winter can send warm words.', x('elsa'), ['The cold never bothered this letter.', 'Let the magic unfold.', 'A frost-sealed wish just for you.']),
    pal('Anna', 'I walked all winter to bring this.', x('anna'), ['Do you want to open a letter?', 'Warm hugs from Arendelle!', 'This one is worth melting for.']),
    pal('Olaf', 'I’m made of snow and good news!', x('olaf'), ['Hi! I like warm hugs!', 'I brought mail—and I didn’t melt!', 'Some letters are worth melting for.']),
    pal('Neve', 'The north wind told me about you.', k('#8d7ad9', 'bob', '#7fd0f0', { skin: '#c98e6c', hat: 'ice', item: 'wand' })),
    pal('Flurry', 'I only melt for good letters.', puff('#f4fbff', { hat: 'beanie', item: 'scarf', scarf: '#ff6f8f' })),
    pal('Pip', 'Waddle waddle. Mail!', c('creature', '#4d5f8f', { spots: 'face', beak: '#ffb03a', tail: false, hat: 'beanie', item: 'letter' })),
  ],
  wizard: [
    pal('Harry', 'Mischief managed—mail delivered.', x('harry'), ['An owl left this for you.', 'Expecto good news!', 'Lumos! Time to read.']),
    pal('Hermione', 'I double-checked every spell on this.', x('hermione'), ['It’s levio-SA, not levio-SAH.', 'I found the best parchment.', 'Do read every word carefully.']),
    pal('Ron', 'Bloody brilliant letter, this one.', x('ron'), ['Hope there are chocolate frogs inside!', 'Delivered faster than Errol.', 'Don’t forget to write back.']),
    pal('Hedwig', 'Hoo! Special owl post.', x('hedwig'), ['*ruffles feathers proudly*', 'Fresh from the Owlery!', 'Wax seal intact!']),
  ],
  kitty: [
    pal('Bow Kitten', 'A sweet bow-tied note for you!', x('kitty'), ['You can never have too many friends!', 'Sending extra sweetness today.', 'Ribbon sealed with a smile.']),
    pal('Melody Bunny', 'Soft clouds and kind words.', x('melody'), ['Hoppy mail day!', 'I picked a daisy just for you.', 'Something cozy is inside.']),
    pal('Cloud Pup', 'Floated right over with this!', x('cinnamon'), ['Tail wags and warm wishes!', 'Special delivery from the clouds.', 'Open me when you smile.']),
  ],
  chatcat: [
    pal('Tabby', 'Psst. You have mail!', x('tabby_chat'), ['Spill! Who is it from?', 'I sat on the envelope to warm it.', 'Meow means hello!']),
    pal('Plum', 'Spill. I want every word.', c('creature', '#c7a6f5', { ears: 'cat', hat: 'bow' })),
    pal('Soot', 'I read it already. Kidding!', c('creature', '#5f5872', { ears: 'cat', iris: '#e8c23a', hat: 'party' })),
  ],
  coffee: [pal('Latte', 'I kept your seat warm.', c('creature', '#e9c9a4', { ears: 'cat', item: 'scarf', scarf: '#7a452c' })), pal('Mira', 'Two cups. One is yours.', k('#4a2c22', 'buns', '#c9704a', { skin: '#c98e6c', item: 'letter' })), pal('Bean Bear', 'Slow down and read.', c('creature', '#8d5f45', { ears: 'bear', hat: 'beanie' }))],
  idol: [
    pal('Aiko', 'One, two, this song is yours!', x('idol_star'), ['Encore coming right up!', 'Glow sticks high for this letter!', 'Tonight’s spotlight is on you.']),
    pal('Kazu', 'I wrote you a chorus.', k('#f4c24e', 'spike', '#2b2350', { item: 'scarf', scarf: '#ff5ab0' })),
    pal('Echo', 'La la, delivery!', bot('#f6d8ff', { iris: '#ffe45e' })),
  ],
  yesterday: [pal('Mr. Tuppence', 'The old post never forgets.', c('creature', '#d9b48a', { ears: 'bear', hat: 'tophat', item: 'letter' })), pal('Dot', 'Just like in the old days.', k('#7a4a2c', 'curls', '#c4694a', { hat: 'bow' })), pal('Sepia', 'Purr. Vintage delivery.', c('creature', '#e6cfae', { ears: 'cat', iris: '#8a6a3a', item: 'scarf', scarf: '#6b7f5a' }))],
  doom: [
    pal('Doctor Doom', 'The citadel has summoned you.', x('doom'), ['Doom wills that you read this.', 'Sealed under sovereign decree.', 'Even steel bows to thoughtful words.']),
    pal('Doombot', 'Message authenticated.', x('doombot'), ['Latveria priority dispatch.', 'Sensors detect heartfelt ink.', 'Awaiting recipient response.']),
    pal('Sentinel', 'Emerald sigil active.', x('emerald_sentinel'), ['Rune barrier lifted.', 'Transmission verified.', 'Proceed to break the seal.']),
  ],
  fairy: [pal('Posy', 'I sprinkled it twice.', k('#f08ac0', 'buns', '#a6e08f', { wings: '#d9f6ff', hat: 'flower', item: 'wand' })), pal('Fig', 'Make a wish!', k('#6fbf8f', 'curls', '#ffd479', { skin: '#b57c58', wings: '#ffe6fb' })), pal('Dewdrop', 'The flowers say hi.', puff('#d8ffe4', { sprout: '#6fc26a', hat: 'flower' }))],
  forest: [pal('Ember', 'I took the shortcut through the trees.', c('creature', '#f28a45', { ears: 'fox', inner: '#5a3340', spots: 'face', item: 'letter' })), pal('Moss', 'Shh. Listen to this one.', puff('#bfe8a0', { sprout: '#4f9a4a' })), pal('Clover', 'Hop hop, delivery!', c('creature', '#e8d3b8', { ears: 'bunny', hat: 'flower' }))],
  glam: [pal('Coco', 'Iconic. Open it.', k('#ffd86b', 'long', '#ff4fa3', { hat: 'crown' })), pal('Dazzle', 'Sparkle first, read second.', c('creature', '#ffb6dc', { ears: 'unicorn', hat: 'halo' })), pal('Pepper', 'Strike a pose!', c('creature', '#fff0f6', { ears: 'cat', hat: 'tophat' }))],
  princess: [
    pal('Snow White', 'Seven friends helped me carry it.', x('snowwhite'), ['Fairest letter in the land!', 'Have a bite of sweetness.', 'Wishes really do come true.']),
    pal('Glass Princess', 'By royal midnight invitation.', x('cinderella'), ['Before the clock strikes twelve!', 'Bippity boppity mail!', 'A dream sealed in blue.']),
    pal('Rose Princess', 'Tale as old as this letter.', x('belle'), ['Be my guest and read on!', 'Better than any library book.', 'An enchanted rose for you.']),
    pal('Lumi', 'The castle sends its love.', c('creature', '#fff6fd', { ears: 'unicorn', inner: '#c9a6ff', item: 'scarf', scarf: '#c9a6ff' })),
  ],
  anime: [pal('Sora', 'Hurry, the train is here!', k('#3f5fae', 'spike', '#ff6b7d', { item: 'scarf', scarf: '#fff' })), pal('Hina', 'I ran all the way!', k('#ff8fb0', 'buns', '#5aa9e8', {})), pal('Hoshi', 'Yay, you came!', puff('#fff', { sprout: '#7ccf6f' }))],
  hero: [
    pal('Spider-Man', 'Friendly neighborhood delivery!', x('spider'), ['My spider-sense says you’ll love this.', 'With great mail comes great feelings!', 'Swung across town just for you.']),
    pal('Shadow Spider', 'Dropped in straight from the skyline.', x('miles'), ['Leap of faith—open it!', 'Anyone can wear the mask.', 'City lights led me here.']),
    pal('Iron Hero', 'Delivered at Mach speed.', x('iron'), ['Arc reactor fully charged.', 'Priority stark delivery.', 'Suiting up for kind words.']),
  ],
  galaxy: [pal('Orbit', 'Zero gravity, full heart.', c('creature', '#cfd8ff', { ears: 'cat', hat: 'helmet' })), pal('Twinkle', 'I fell for this letter.', puff('#ffe59a', { hat: 'halo' })), pal('Lyra', 'Written in the stars.', k('#7b5ad6', 'long', '#2e2a6b', { hat: 'halo', item: 'wand' }))],
  vampire: [
    pal('The Count', 'Do come in—I’ve been expecting you.', x('dracula'), ['I only deliver after dusk.', 'Sealed beneath a blood moon.', 'A timeless note for you.']),
    pal('Vesper', 'Flapping through the night air.', c('creature', '#6e3656', { ears: 'fox', wings: '#4a1f38', iris: '#ff5470', tail: false })),
    pal('Boo', 'Boo! Did I scare you?', puff('#f1ecff', { hat: 'tophat' })),
  ],
  academia: [pal('Quill', 'Found this between chapters.', k('#5a3826', 'bob', '#7a5a3a', { item: 'letter' })), pal('Inkwell', 'Quiet. Reading in progress.', c('creature', '#6a5a52', { ears: 'cat', iris: '#d9a94a', hat: 'tophat' })), pal('Sage', 'One more page.', c('creature', '#d8b98c', { ears: 'bear', item: 'scarf', scarf: '#3f6b4f' }))],
  sakura: [
    pal('Hana', 'It arrived with the blossoms.', x('sakura_spirit'), ['Petals drift gently today.', 'Pause and savor this note.', 'Spring sends its warmest regards.']),
    pal('Momo', 'Sit with me a while.', c('creature', '#fff6f4', { ears: 'bunny', hat: 'flower' })),
    pal('Kiri', 'Spring says hello.', c('creature', '#ffd9a8', { ears: 'fox', inner: '#ff8fb5', spots: 'face' })),
  ],
  royal: [pal('Regent', 'A letter from the court.', c('creature', '#f4c46a', { ears: 'bear', hat: 'crown', item: 'cape', scarf: '#9c1d45' })), pal('Lady Vela', 'Break the seal, please.', k('#e8e2f0', 'curls', '#7a2b8c', { skin: '#8d5a40', hat: 'crown' })), pal('Page', 'Announcing your post!', c('creature', '#e8ecf5', { ears: 'cat', hat: 'party', item: 'letter' }))],
  paris: [pal('Margot', 'Par avion, just for you.', k('#4a2c22', 'bob', '#c9374f', { item: 'scarf', scarf: '#fff' })), pal('Croissant', 'Bonjour!', c('creature', '#f2c38a', { ears: 'cat', item: 'scarf', scarf: '#c9374f' })), pal('Lou', 'I cycled it over.', c('creature', '#c9d0e8', { ears: 'bunny', hat: 'tophat' }))],
  ocean: [pal('Bubbles', 'Swam it here myself.', puff('#ffb05a', { iris: '#2a7fa8' })), pal('Marlo', 'Fresh from the reef.', k('#1f7f8f', 'curls', '#ff8a6a', { skin: '#b57c58', tail: '#3fc3b0' })), pal('Inky', 'Eight arms, one letter.', puff('#c99cf5', { hat: 'crown' }))],
  space: [
    pal('Commander Cosmo', 'Houston, we have mail.', x('astronaut'), ['Floating past the stars for you.', 'Zero gravity, maximum heart.', 'Mission: deliver smiles.']),
    pal('Beep-9', 'Delivery from orbit.', bot('#eef2fa')),
    pal('Zib', 'On my planet we hug letters.', puff('#a8f08a', { hat: 'horns' })),
  ],
  retro: [pal('Pixel', 'You’ve got mail!', bot('#ffd0ef', { iris: '#ffe45e' })), pal('Jazz', 'Totally rad letter.', k('#7a3cf0', 'spike', '#3df5e0', { hat: 'goggles' })), pal('Waffles', 'Rewind and read again.', c('creature', '#7fe8da', { ears: 'bear', hat: 'beanie' }))],
  christmas: [
    pal('Santa Claus', 'You are very much on the nice list.', x('santa'), ['Ho ho ho! Open this right away.', 'Straight from the North Pole!', 'Wishing you cozy magic.']),
    pal('Rudolph', 'My nose lit the way here!', x('reindeer'), ['Guided the sleigh straight to you!', 'Jingle all the way.', 'Ready for warm cocoa!']),
    pal('Holly', 'No peeking before now.', k('#c9542f', 'braids', '#2e8a55', { hat: 'santa', item: 'letter' })),
  ],
  newyear: [pal('Fizz', 'Happy 2027!', c('creature', '#fff3d6', { ears: 'bunny', hat: 'party' })), pal('Ember', 'First letter of the year!', c('creature', '#f28a45', { ears: 'fox', inner: '#5a3340', spots: 'face', hat: 'party' })), pal('Nila', 'Make a wish at midnight.', k('#24194a', 'long', '#e8b84a', { skin: '#a86f4c', hat: 'party', item: 'wand' }))],
  teddy: [
    pal('Honey Bear', 'Incoming hug!', x('teddy'), ['Stitched with love for you.', 'Soft paws, warm words.', 'A pocket-sized bear hug.']),
    pal('Marshmallow', 'I kept it warm.', c('creature', '#fff4ea', { ears: 'bear', hat: 'bow', item: 'letter' })),
    pal('Cocoa', 'Honey first, letters second.', c('creature', '#8d5f45', { ears: 'bear', hat: 'beanie' })),
  ],
  cloud: [pal('Nimbus', 'I puffed you a cloud.', c('creature', '#b8d4ff', { ears: 'dragon', inner: '#ffd86b', wings: '#cdb6ff' })), pal('Cirrus', 'Floating this to you.', puff('#fff', { hat: 'halo' })), pal('Skye', 'Look up!', k('#9fc0ff', 'long', '#ffc1de', { wings: '#fff', hat: 'halo' }))],
  midnight: [pal('Luna', 'Someone stayed up for you.', c('creature', '#8a78c8', { ears: 'cat', iris: '#ffc45e', item: 'scarf', scarf: '#ff8fb5' })), pal('Romy', 'Read it by moonlight.', k('#2a1c44', 'long', '#b83a63', { hat: 'flower' })), pal('Glim', 'I lit the way.', puff('#ffe9a8', { sprout: '#8fd0a0' }))],
  roses: [pal('Rosie', 'Picked fresh for you.', c('creature', '#ffe4e8', { ears: 'bunny', hat: 'flower', item: 'letter' })), pal('Briar', 'Careful, it’s precious.', k('#8a2f3f', 'braids', '#e8546b', { hat: 'flower' })), pal('Honey', 'Buzz… I mean, hello!', puff('#ffd45c', { hat: 'halo' }))],
  cyber: [
    pal('Neon Droid', 'Encrypted packet received.', x('cyberdroid'), ['Decrypting heartfelt signal.', 'Neon rain can’t stop this delivery.', 'Transmission: 100% genuine.']),
    pal('Neon', 'Jacked in, message out.', k('#00d8c0', 'bob', '#ff2bd6', { hat: 'goggles' })),
    pal('Byte', 'Purr protocol engaged.', c('creature', '#4b3f8f', { ears: 'cat', inner: '#00f0d0', iris: '#ff2bd6', item: 'scarf', scarf: '#ff2bd6' })),
  ],
  detective: [
    pal('Sleuth', 'The clues point to affection.', x('sherlock'), ['Elementary! This letter is for you.', 'Every word checked under glass.', 'Case closed: you’re appreciated.']),
    pal('Clue', 'I followed the ink.', c('creature', '#e0b27a', { ears: 'bear', hat: 'sleuth', item: 'letter' })),
    pal('Marlowe', 'Case closed. You’re loved.', k('#3a2a20', 'bob', '#8d6840', { hat: 'sleuth' })),
  ],
  dino: [
    pal('Rex', 'RAWR. That means hello.', x('trex'), ['Tiny arms, giant letter!', 'Stomped all the way over.', 'Have a dino-mite day!']),
    pal('Trixie', 'Three horns, one sweet note.', x('triceratops'), ['I guarded it carefully!', 'Fresh from the fern valley.', 'Open whenever you’re ready.']),
    pal('Pebble', 'I did not eat the letter.', c('creature', '#7fc8e8', { ears: 'dragon', inner: '#ffd45c', item: 'letter' })),
  ],
  mermaid: [
    pal('Sea Princess', 'I came up to the surface for you.', x('ariel'), ['Part of your world today!', 'Carried safely across the waves.', 'Treasures of the tide inside.']),
    pal('Coraline', 'The tide says you’re missed.', k('#f06ab0', 'long', '#b57be8', { tail: '#3fc3b0', hat: 'flower' })),
    pal('Pearl', 'I kept it dry. Mostly.', k('#6a55d0', 'buns', '#ff9fc2', { skin: '#8d5a40', tail: '#ff8fb5' })),
  ],
  barbie: [
    pal('Rosalie', 'Pure pink elegance, just for you.', x('barbie'), ['Life looks prettier in pink!', 'Sealed with a silk bow.', 'Sparkle bright today!']),
    pal('Mimi', 'Woof! Ready for tea party mail.', c('creature', '#ffd4e8', { ears: 'bunny', hat: 'bow', inner: '#ff8fb8' })),
    pal('Chérie', 'Sent with rose-gold magic.', k('#f4c45c', 'long', '#ff5fa2', { hat: 'crown' })),
  ],
};

const ALL = {};
Object.entries(CASTS).forEach(([world, list]) => list.forEach((p, i) => { ALL[`${world}-${i}`] = p; }));
export const castFor = (world) => (CASTS[world] || []).map((p, i) => ({ ...p, id: `${world}-${i}` }));
export const allPals = () => Object.entries(ALL).map(([id, p]) => ({ ...p, id }));
export const getPal = (id) => ALL[id] || null;

export function Art({ id }) {
  const uid = useId().replace(/:/g, '');
  const p = ALL[id];
  if (!p) return null;
  const s = p.spec;
  if (s.kind === 'custom') return <CustomArt name={s.custom} uid={uid} />;
  const Body = { creature: Creature, kid: Kid, bot: Bot, puff: Puff, snowman: Snowman, santa: Santa }[s.kind];
  return <>{s.pony && <path className="sway" d="M146 74q56-6 40 62t6 70q-44-12-34-66t-30-52Z" fill={s.pony} {...O} />}{s.item === 'cape' && ITEMS.cape(s.scarf)}<Body s={s} />{s.item && s.item !== 'cape' && ITEMS[s.item](s.scarf)}{s.hat && HATS[s.hat]}</>;
}

export default function Character({ id, onPoke, size = '100%', say, showLabel = false }) {
  const p = ALL[id];
  const [n, setN] = useState(-1);
  const [tapCount, setTapCount] = useState(0);
  useEffect(() => {
    if (n < 0) return undefined;
    const t = setTimeout(() => setN(-1), 3600);
    return () => clearTimeout(t);
  }, [n, tapCount]);
  if (!p) return null;
  const lines = p.quotes || [p.line, 'Tap again for a secret!', 'Sent with care.'];
  const poke = () => {
    setN((v) => (v + 1) % lines.length);
    setTapCount((c) => c + 1);
    onPoke?.();
  };
  const text = say || (n >= 0 ? lines[n] : null);
  return (
    <motion.button
      type="button"
      className="character"
      style={{ width: size }}
      onClick={poke}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      animate={tapCount > 0 ? { y: [0, -14, 0] } : undefined}
      transition={{ type: 'spring', stiffness: 360, damping: 18 }}
      aria-label={`Say hi to ${p.name}`}
    >
      <AnimatePresence>
        {text && (
          <motion.span
            key={text}
            className="speech"
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.94 }}
            transition={{ duration: 0.2 }}
          >
            {text}
          </motion.span>
        )}
      </AnimatePresence>
      <svg viewBox="0 0 200 230" width="100%" className="animate-float-slow">
        <ellipse cx="100" cy="221" rx="62" ry="8" fill="#000" opacity=".22" />
        <Art id={id} />
      </svg>
      {showLabel && <span className="char-label">{p.name}</span>}
    </motion.button>
  );
}
