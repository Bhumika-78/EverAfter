// Template writer. Works offline; the server can optionally use a real model instead.
export const TONES = ['Emotional', 'Heartfelt', 'Funny', 'Cute', 'Deep', 'Poetic', 'Dramatic', 'Nostalgic', 'Sweet', 'Formal', 'Casual'];
export const LENGTHS = ['Short', 'Medium', 'Long'];

const OCC = {
  'New Year 2027': ['Happy New Year! May 2027 be gentle with you and generous too.', 'I hope 2027 brings you mornings you look forward to.'],
  Birthday: ['Happy birthday! The world got noticeably better the day you arrived.', 'I hope this year of your life is your favourite one yet.'],
  Christmas: ['Merry Christmas! I hope your home is warm and your plate is full.', 'May the quiet parts of this season be as lovely as the bright ones.'],
  Friendship: ['I’m really glad you’re my friend.', 'Having you around makes ordinary days better.'],
  'Thank You': ['Thank you, truly. What you did mattered more than you know.', 'I haven’t forgotten how you showed up for me.'],
  Appreciation: ['I want you to know how much you’re appreciated.', 'You do so much quietly, and I do notice.'],
  Apology: ['I’m sorry. You deserved better from me.', 'I want to make this right, in whatever time you need.'],
  Congratulations: ['Congratulations! You earned every bit of this.', 'Look at you. I’m so proud.'],
  'Good Luck': ['Good luck! You’re more ready than you feel.', 'Whatever happens, I’m in your corner.'],
  'Just Because': ['No special reason. You crossed my mind and I smiled.', 'This is a letter for no occasion except you.'],
  Custom: ['There’s something I wanted to tell you properly.', 'Some things are better written than said.'],
};
const TONE = {
  Emotional: ['I don’t say it enough, but you mean a great deal to me.', 'Some days, thinking of you is what gets me through.', 'My throat goes a little tight just writing this.'],
  Heartfelt: ['You have a way of making people feel they belong.', 'Your kindness stays with me long after we’ve talked.', 'I’m grateful our paths crossed.'],
  Funny: ['I would have bought a present, but then you’d expect one every time.', 'You are my favourite person to be mildly annoyed by.', 'This letter is free, which I think shows enormous restraint.'],
  Cute: ['You’re the sprinkles on my day.', 'Sending one squishy hug, handle with care.', 'If you were a sticker, I’d put you everywhere.'],
  Deep: ['We change so much, and I like who you’re becoming.', 'The people who see us clearly are rare. You’re one of mine.', 'Time is the most honest gift, and you’ve given me yours.'],
  Poetic: ['You are the lamp left on in a window at dusk.', 'Like a tide, my thoughts keep returning to your shore.', 'May your days unfold like petals, one bright edge at a time.'],
  Dramatic: ['Stop everything. This is of the utmost importance.', 'Empires may fall, but my regard for you shall not.', 'I write this by candlelight, with tremendous feeling.'],
  Nostalgic: ['I keep replaying the silly little moments we had.', 'Remember when an ordinary afternoon could last forever with you?', 'Some songs still sound like the two of us.'],
  Sweet: ['You make the world softer just by being in it.', 'I hope something tiny and lovely happens to you today.', 'You’re my favourite notification.'],
  Formal: ['I wish to express my sincere regard for you.', 'Your thoughtfulness has been greatly valued.', 'Please accept my warmest wishes.'],
  Casual: ['Hope you’re doing good, seriously.', 'Just wanted to say you’re pretty great.', 'We should hang out soon.'],
};
const WHO = {
  Friend: 'Friends like you are hard to find.', 'Best Friend': 'You’re still the first person I want to tell everything.', Sibling: 'Growing up with you means nobody else gets my jokes quite like you.',
  Parent: 'So much of what’s good in me started with you.', Teacher: 'What you taught me has lasted well beyond the classroom.', Classmate: 'School is easier with you in the room.', 'Someone Special': 'My favourite place is wherever you are.', Other: 'You matter to me in a way that’s all your own.',
};
const CLOSE = { Formal: 'With kind regards and every good wish.', Funny: 'Now go and be brilliant. Or nap. Both count.', Dramatic: 'Until we meet again, under kinder skies.', Casual: 'Talk soon!', Poetic: 'Keep this somewhere the light can find it.', _: 'Take good care of yourself, for me.' };

const pick = (list, seed) => list[Math.abs(seed) % list.length];

export function generate({ tone = 'Heartfelt', length = 'Medium', occasion = 'Just Because', recipientType = 'Friend', to = '', seed = 0, memory = '' }) {
  const o = OCC[occasion] || OCC.Custom, t = TONE[tone] || TONE.Heartfelt;
  const open = to.trim() ? `Dear ${to.trim()},` : 'Hello you,';
  const close = CLOSE[tone] || CLOSE._;
  const extra = memory.trim() ? `I keep thinking about ${memory.trim().replace(/[.!?]+$/, '')}.` : '';
  const a = pick(o, seed), b = pick(t, seed), c = WHO[recipientType] || WHO.Other, d = pick(t, seed + 1), e = pick(t, seed + 2), f = pick(o, seed + 1);
  const paras = length === 'Short' ? [`${a} ${extra || b}`] : length === 'Medium' ? [a, [b, c, extra].filter(Boolean).join(' '), close] : [a, `${b} ${d}`, [c, extra].filter(Boolean).join(' '), `${e} ${f}`, close];
  return [open, ...paras].join('\n\n');
}

// Buttons like "Make it funnier" re-run the writer with adjusted inputs.
export function refine(action, state) {
  const s = { ...state };
  const order = LENGTHS.indexOf(s.length);
  if (action === 'another') s.seed = (s.seed || 0) + 1;
  if (action === 'funnier') { s.tone = 'Funny'; s.seed = (s.seed || 0) + 1; }
  if (action === 'emotional') { s.tone = 'Emotional'; s.seed = (s.seed || 0) + 1; }
  if (action === 'shorten') s.length = LENGTHS[Math.max(0, order - 1)];
  if (action === 'expand') s.length = LENGTHS[Math.min(2, order + 1)];
  return s;
}
