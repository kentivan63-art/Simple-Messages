export type CardThemeId = 'evergreen' | 'starlight' | 'fireside' | 'hearth';
export type AnimationSceneId = 'snowfall' | 'twinkle' | 'candlelight' | 'bells';
export type WaxSealId = 'pine' | 'star' | 'heart' | 'bell';

export interface GreetingCardData {
  id: string;
  recipientName: string;
  senderName: string;
  headline: string;
  message: string;
  theme: CardThemeId;
  animation: AnimationSceneId;
  seal: WaxSealId;
  createdAt: string;
}

export interface CardThemeMeta {
  id: CardThemeId;
  name: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  fallbackGradient: string;
  cardBg: string;
  cardText: string;
  cardMuted: string;
  cardBorder: string;
  accentColor: string;
  isDark: boolean;
}

export const CARD_THEMES: Record<CardThemeId, CardThemeMeta> = {
  evergreen: {
    id: 'evergreen',
    name: 'Evergreen Wreath',
    subtitle: 'Fresh cedar, winterberries & ivory linen',
    image: '/src/assets/images/theme_evergreen_wreath_1797093677271.jpg',
    imageAlt: 'Handmade evergreen Christmas wreath with red winterberries and dried oranges on linen paper',
    fallbackGradient: 'from-[#183D31] via-[#244E3F] to-[#11221C]',
    cardBg: 'bg-[#FFFEFA]',
    cardText: 'text-[#13221C]',
    cardMuted: 'text-[#4D5E56]',
    cardBorder: 'border-[#E2DFD5]',
    accentColor: '#9E1B24',
    isDark: false,
  },
  starlight: {
    id: 'starlight',
    name: 'Starlight Village',
    subtitle: 'Snowy alpine cottages under a midnight star',
    image: '/src/assets/images/theme_starlight_village_1797093677938.jpg',
    imageAlt: 'Storybook snowy mountain village glowing with warm lantern light beneath a bright winter star',
    fallbackGradient: 'from-[#0E1726] via-[#172840] to-[#09101C]',
    cardBg: 'bg-[#0E1826]',
    cardText: 'text-[#F7F4EB]',
    cardMuted: 'text-[#B9C5D4]',
    cardBorder: 'border-[#25364D]',
    accentColor: '#E5B95C',
    isDark: true,
  },
  fireside: {
    id: 'fireside',
    name: 'Fireside Letter',
    subtitle: 'Wax-sealed cotton stationery & beeswax glow',
    image: '/src/assets/images/theme_fireside_letter_1797093677824.jpg',
    imageAlt: 'Cotton Christmas envelope with crimson wax seal beside a lit taper candle and fir sprig',
    fallbackGradient: 'from-[#3B1E18] via-[#542C22] to-[#23110D]',
    cardBg: 'bg-[#FAF6EE]',
    cardText: 'text-[#241814]',
    cardMuted: 'text-[#68574E]',
    cardBorder: 'border-[#E5DAC8]',
    accentColor: '#9E1B24',
    isDark: false,
  },
  hearth: {
    id: 'hearth',
    name: 'Winter Hearth',
    subtitle: 'Crackling fireplace & twilight snowfall',
    image: '/src/assets/images/hero_christmas_hearth_1797093676910.jpg',
    imageAlt: 'Cozy winter living room with fireplace hearth, trimmed Christmas tree, and snowfall outside',
    fallbackGradient: 'from-[#1E2B25] via-[#2D3C34] to-[#131C18]',
    cardBg: 'bg-[#16231D]',
    cardText: 'text-[#F5F3EC]',
    cardMuted: 'text-[#B4C2B9]',
    cardBorder: 'border-[#2B3F35]',
    accentColor: '#DFB15B',
    isDark: true,
  },
};

export const ANIMATION_SCENES: {
  id: AnimationSceneId;
  label: string;
  description: string;
}[] = [
  {
    id: 'snowfall',
    label: 'Gentle Snowfall',
    description: 'Soft drifting snowflakes across the card',
  },
  {
    id: 'twinkle',
    label: 'Garland Lights',
    description: 'Warm twinkling fairy bulbs along the top border',
  },
  {
    id: 'candlelight',
    label: 'Candle Glow',
    description: 'Flickering beeswax candlelight ambience',
  },
  {
    id: 'bells',
    label: 'Winter Stars',
    description: 'Drifting golden stars & festive bell shimmer',
  },
];

export const WAX_SEALS: {
  id: WaxSealId;
  label: string;
}[] = [
  { id: 'pine', label: 'Spruce' },
  { id: 'star', label: 'North Star' },
  { id: 'heart', label: 'Warmth' },
  { id: 'bell', label: 'Chime' },
];

export interface MessageStarter {
  id: string;
  label: string;
  headline: string;
  message: string;
}

export const MESSAGE_STARTERS: MessageStarter[] = [
  {
    id: 'warm-family',
    label: 'Family & Loved Ones',
    headline: 'Warmest Wishes This Christmas',
    message:
      'May your home be filled with the quiet comfort of candlelight, laughter around the table, and moments that stay warm in your memory long after the snow melts. Thinking of you with so much love this season.',
  },
  {
    id: 'across-miles',
    label: 'Across the Miles',
    headline: 'Sending Love Across the Winter Sky',
    message:
      'Even though distance separates our tables this December, you are right at the center of our holiday thoughts. Wishing you peaceful mornings, bright evenings, and every good thing in the year ahead.',
  },
  {
    id: 'close-friend',
    label: 'Dear Friend',
    headline: 'Grateful for You This Season',
    message:
      'Thank you for bringing steadiness, humor, and genuine warmth to this entire year. Here is to slow cups of cocoa, good music, and a Christmas full of rest and joy.',
  },
  {
    id: 'short-sweet',
    label: 'Short & Timeless',
    headline: 'Merry Christmas & Happy New Year',
    message:
      'Wishing you a peaceful holiday season surrounded by the people and traditions you love most, and a bright, healthy start to the new year.',
  },
];

export const SAMPLE_GREETINGS: GreetingCardData[] = [
  {
    id: 'sample-claire',
    recipientName: 'Claire & Daniel',
    senderName: 'Elena',
    headline: 'Warmest Wishes This Christmas',
    message:
      'May your home be filled with the quiet comfort of candlelight, laughter around the table, and moments that stay warm in your memory long after the snow melts. Sending all my love from snowy Seattle.',
    theme: 'evergreen',
    animation: 'twinkle',
    seal: 'pine',
    createdAt: '2026-12-12T08:00:00Z',
  },
  {
    id: 'sample-mateo',
    recipientName: 'Mateo',
    senderName: 'Samira & Leo',
    headline: 'Sending Love Across the Winter Sky',
    message:
      'Even though miles keep us apart this December, you are right at the center of our holiday wishes. Wishing you peaceful mornings, glowing fairy lights, and a joyful new year ahead.',
    theme: 'starlight',
    animation: 'snowfall',
    seal: 'star',
    createdAt: '2026-12-11T18:30:00Z',
  },
  {
    id: 'sample-grandma',
    recipientName: 'Grandma Rose',
    senderName: 'Your Whole Family',
    headline: 'By the Hearth, Thinking of You',
    message:
      'Thank you for every story, every warm sweater, and every holiday tradition you taught us to cherish. We cannot wait to gather around your table soon. Merry Christmas with all our hearts.',
    theme: 'fireside',
    animation: 'candlelight',
    seal: 'heart',
    createdAt: '2026-12-10T14:15:00Z',
  },
];
