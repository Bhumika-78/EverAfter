const ENUMS = {
  align: ['left', 'center', 'right'],
  expiry: ['never', '1d', '7d', '30d', '365d'],
  charPos: ['sides', 'left', 'right'],
  motion: ['on', 'off'],
};
const TEXT = { themeId: 30, variant: 20, occasion: 40, recipientType: 40, to: 60, from: 60, title: 80, message: 3000, date: 40, signature: 60, font: 20, paper: 20, envelope: 20, stamp: 20, initials: 3, seal: 20, music: 20, buddy: 30, envColor: 7, envPattern: 20 };
const slug = /^[a-z0-9-]*$/i;
const num = (v, min, max, d) => (Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d);

// Whitelists every field: anything unknown is dropped, so clients cannot store arbitrary data.
export function cleanLetter(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { error: 'Send the letter as a JSON object.' };
  const out = {};
  for (const [key, max] of Object.entries(TEXT)) {
    const v = input[key] ?? '';
    if (typeof v !== 'string') return { error: `"${key}" must be text.` };
    if (v.length > max) return { error: `"${key}" is longer than ${max} characters.` };
    out[key] = v;
  }
  for (const key of ['themeId', 'variant', 'font', 'paper', 'envelope', 'stamp', 'seal', 'music', 'buddy', 'envPattern']) if (!slug.test(out[key])) return { error: `"${key}" is not valid.` };
  if (out.envColor && !/^#[0-9a-f]{6}$/i.test(out.envColor)) return { error: '"envColor" is not valid.' };
  for (const key of ['paper', 'envelope', 'stamp', 'seal', 'music']) out[key] ||= 'theme';
  out.envPattern ||= 'world';
  if (!out.themeId) return { error: 'Choose a world for your letter.' };
  if (!out.message.trim()) return { error: 'Write a message before sealing.' };
  for (const [key, list] of Object.entries(ENUMS)) out[key] = list.includes(input[key]) ? input[key] : list[0];
  out.size = num(input.size, 15, 28, 20);
  out.sfx = input.sfx !== false;
  out.showCharacter = input.showCharacter !== false;
  const decorations = Array.isArray(input.decorations) ? input.decorations : [];
  if (decorations.length > 40) return { error: 'A letter can hold up to 40 decorations.' };
  out.decorations = decorations.map((d, i) => ({
    id: typeof d?.id === 'string' && slug.test(d.id) ? d.id.slice(0, 16) : `d${i}`,
    type: typeof d?.type === 'string' && slug.test(d.type) ? d.type.slice(0, 20) : 'star',
    color: /^#[0-9a-f]{3,8}$/i.test(d?.color) ? d.color : '#b3263e',
    x: num(d?.x, 0, 100, 50), y: num(d?.y, 0, 100, 50), r: num(d?.r, -720, 720, 0), s: num(d?.s, 0.4, 3.5, 1),
  }));
  return { letter: out };
}
