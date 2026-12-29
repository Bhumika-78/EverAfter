export const OCCASIONS = ['New Year 2027', 'Birthday', 'Christmas', 'Friendship', 'Thank You', 'Appreciation', 'Apology', 'Congratulations', 'Good Luck', 'Just Because', 'Custom'];
export const RECIPIENTS = ['Friend', 'Best Friend', 'Sibling', 'Parent', 'Teacher', 'Classmate', 'Someone Special', 'Other'];
export const FONTS = {
  romantic: ['Romantic cursive', "'Dancing Script', cursive", 1.12],
  vintage: ['Vintage handwriting', "'Homemade Apple', cursive", 0.82],
  magical: ['Magical handwriting', "'Caveat', cursive", 1.2],
  cute: ['Cute handwritten', "'Gochi Hand', cursive", 1.1],
  calligraphy: ['Elegant calligraphy', "'Great Vibes', cursive", 1.28],
  typewriter: ['Typewriter', "'Special Elite', monospace", 0.9],
  serif: ['Classic serif', "'EB Garamond', serif", 1.02],
  modern: ['Modern minimal', "'Quicksand', sans-serif", 0.92],
  playful: ['Playful handwriting', "'Fredoka', sans-serif", 0.94],
};
export const PAPERS = {
  theme: 'World’s own',
  gingham: 'Pink gingham',
  clouds: 'Dreamy clouds',
  notebook: 'Cute notebook',
  berry: 'Strawberry cream',
  lavender: 'Lavender lace',
  pink: 'Pink polka',
  floral: 'Floral garden',
  snow: 'Snow paper',
  cream: 'Cream paper',
  handmade: 'Handmade paper',
  parchment: 'Vintage parchment',
  starry: 'Starry night',
  dark: 'Dark velvet',
  magic: 'Magical parchment',
  classified: 'Classified file',
};
export const ENVELOPES = { theme: 'World’s own', classic: 'Classic', vintage: 'Vintage', magical: 'Magical', wax: 'Wax-sealed', heart: 'Heart', floral: 'Floral', minimal: 'Minimal' };
export const STAMPS = ['theme', 'heart', 'star', 'flower', 'butterfly', 'moon', 'initials', 'snowflake', 'crown', 'firework'];
export const SEALS = { theme: null, Red: '#b3263e', Gold: '#c29524', Silver: '#98a4b3', Pink: '#e5699a', Purple: '#7d4bc4', Emerald: '#1f7a57' };
export const STICKERS = ['heart', 'star', 'flower', 'butterfly', 'sparkle', 'snowflake', 'moon', 'bow', 'ribbon', 'squiggle', 'paw', 'crown', 'rose', 'leaf', 'shell', 'planet', 'rocket', 'tree', 'firework', 'cloud', 'feather', 'candle', 'bolt', 'bat'];
export const EMOJI = ['❤️', '🥰', '😊', '😂', '🥹', '✨', '🎉', '🎂', '🌸', '🌙', '⭐', '🤗', '🙏', '💛', '🫶', '🎄'];
export const EXPIRY = { never: 'Never', '1d': '1 day', '7d': '7 days', '30d': '30 days', '365d': '1 year' };

export const blankLetter = (themeId = 'ice') => ({
  themeId, variant: 'gold', occasion: themeId === 'newyear' ? 'New Year 2027' : 'Just Because', recipientType: 'Friend',
  to: '', from: '', title: '', message: '', date: '', signature: '',
  font: '', align: 'left', size: 20, paper: 'theme', envelope: 'theme', stamp: 'theme', initials: '', seal: 'theme',
  buddy: '', envColor: '', envPattern: 'world', decorations: [], music: 'theme', sfx: true, showCharacter: true, motion: 'on', charPos: 'sides', expiry: 'never',
});
export const ENV_COLORS = ['#ffc4da', '#ff8fab', '#e4475b', '#ffd08a', '#fff0b8', '#bfe8c8', '#7fd6cf', '#bfe0ff', '#7f9cf5', '#d8c2ff', '#8e5fc9', '#fff8ee', '#3a2a55', '#8e2443'];
export const ENV_PATTERNS = ['world', 'plain', 'gingham', 'stripes', 'dots', 'ribbon', 'heart', 'star', 'flower', 'bow', 'paw', 'snowflake', 'butterfly', 'moon', 'crown'];
