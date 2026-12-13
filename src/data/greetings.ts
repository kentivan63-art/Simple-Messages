import { WaxSealId } from '../types/greeting';

export interface MemoryPhotoEntry {
  id: string;
  /** Put your image in public/photos/ and set e.g. '/photos/trip.jpg' */
  src: string;
  /** Short title shown below the photo */
  title: string;
  /** Date or small label shown beside the title */
  dateLabel: string;
  /** Message revealed when flipping the photo card over */
  backMessage: string;
}

export interface DedicatedMessageEntry {
  /** List any full names or nicknames for this person (case-insensitive) */
  names: string[];
  /** Greeting line shown at the top of their letter (e.g. "Dear Elena,") */
  salutation: string;
  /** Short poetic title beneath the salutation */
  headline: string;
  /** Your personal paragraphs written specifically for this friend */
  paragraphs: string[];
  /** Warm closing line above your name */
  closing: string;
  /** Your name or sign-off */
  signature: string;
  /** Wax seal emblem: 'pine' | 'star' | 'heart' | 'bell' */
  seal: WaxSealId;
  /** Optional custom photo memory cards just for this person */
  memories?: MemoryPhotoEntry[];
}

/**
 * ============================================================================
 * HOW TO WRITE A LETTER & CUSTOM PHOTO MEMORIES FOR A SPECIFIC PERSON
 * ============================================================================
 * 1. Copy the template block below (between /* ... * /), remove the comment
 *    markers, and paste it inside `FRIENDS_MESSAGES = [ ... ]`.
 * 2. Put your own picture files inside `public/photos/` (create the folder if
 *    needed), e.g. `public/photos/elena-coffee.jpg`.
 * 3. Anyone whose name is NOT in `FRIENDS_MESSAGES` will still receive the
 *    heartfelt general Christmas message at the bottom of this file!
 *
 * COPY-PASTE EXAMPLE FOR A SPECIFIC PERSON:
 * ----------------------------------------------------------------------------
 *   {
 *     names: ['juan dela cruz', 'juan'], // Accepted names (always lowercase)
 *     salutation: 'Dear Juan,',
 *     headline: 'Grateful for Every Moment This Year',
 *     paragraphs: [
 *       'Write your first paragraph specifically for Juan here.',
 *       'Write your second paragraph here—you can add as many strings as you like.',
 *     ],
 *     closing: 'With warmth this Christmas,',
 *     signature: 'Kent Ivan',
 *     seal: 'pine', // Options: 'pine' | 'star' | 'heart' | 'bell'
 *     // Optional: custom photos shown ONLY when Juan flips to Photo Memory Card
 *     memories: [
 *       {
 *         id: 'juan-photo-1',
 *         src: '/photos/juan-hanging-out.jpg', // File placed in public/photos/
 *         title: 'Our Favorite Catch-Up',
 *         dateLabel: 'December 2026',
 *         backMessage: 'Message on the back of this Polaroid when Juan taps it!',
 *       },
 *     ],
 *   },
 * ============================================================================
 */
export const FRIENDS_MESSAGES: DedicatedMessageEntry[] = [
  {
    names: ['kent ivan', 'kent ivan b. lubas', 'kent ivan lubas', 'kent'],
    salutation: 'Dear Kent,',
    headline: 'Wishing You Peace & Joy This Christmas',
    paragraphs: [
      'Thank you for every moment of care, patience, and quiet effort you poured into this year.',
      'May this Christmas bring you genuine rest, warm company, and a bright start to the year ahead.',
    ],
    closing: 'With warmth this Christmas,',
    signature: 'Your Friend',
    seal: 'star',
  },
  {
    names: ['elena santos', 'elena'],
    salutation: 'Dearest Elena,',
    headline: 'Grateful for Every Mile Together',
    paragraphs: [
      'You have been there through the quiet days, the messy chapters, and the best celebrations without ever wavering. Knowing you is one of the brightest gifts of my life.',
      'I hope this Christmas brings you deep rest, warm laughter, and every joy waiting for you in the new year.',
    ],
    closing: 'With heartfelt love,',
    signature: 'Always Grateful for You',
    seal: 'heart',
  },
  {
    names: ['mateo cruz', 'mateo'],
    salutation: 'Merry Christmas, Mateo,',
    headline: 'Under the Same Winter Sky',
    paragraphs: [
      'Through every season and busy month, your friendship has stayed steady and real. Thank you for standing beside me through it all.',
      'Wishing you peaceful mornings, glowing lights, and a strong, happy new year ahead.',
    ],
    closing: 'With sincere holiday cheer,',
    signature: 'Your Friend Always',
    seal: 'pine',
  },
  {
    names: ['claire reyes', 'claire'],
    salutation: 'Dear Claire,',
    headline: 'Warmest Wishes Written Just for You',
    paragraphs: [
      'Thank you for bringing steadiness, honesty, and genuine warmth to this entire year. People like you make every season feel lighter.',
      'May your home stay cozy, your table stay full, and your heart feel truly remembered this Christmas.',
    ],
    closing: 'Sending warmth and love,',
    signature: 'Warmly This Season',
    seal: 'bell',
  },
  {
    names: ['mom', 'mama', 'nanay'],
    salutation: 'Dearest Mom,',
    headline: 'For the Warmest Heart in Every Season',
    paragraphs: [
      'Everything that makes Christmas feel like home—the warmth in the kitchen, the quiet care behind every detail, and the unconditional love you give all year—started with you.',
      'This season, I hope you get to sit back by the lights, sip something warm, and feel how deeply loved you are.',
    ],
    closing: 'With all my love and gratitude,',
    signature: 'Forever Yours',
    seal: 'heart',
  },
  {
    names: ['dad', 'papa', 'tatay'],
    salutation: 'Dear Dad,',
    headline: 'Wishing You Peace & Fireside Rest',
    paragraphs: [
      'Thank you for being a steady anchor through every season of the year. Your quiet strength, humor, and care mean more than words can hold.',
      'May this Christmas bring you slow mornings, good food around the table, and a well-earned moment of peace.',
    ],
    closing: 'With love and respect,',
    signature: 'Warmly This Christmas',
    seal: 'pine',
  },
];

/**
 * DEFAULT PHOTO MEMORY FLIP CARDS (used when a person does not have their own `memories` list):
 * 1. Drop your own pictures (.jpg, .png, .webp) inside the `public/photos/` folder.
 * 2. Replace `src` below with `'/photos/your-image-name.jpg'`.
 * 3. Edit `title`, `dateLabel`, and `backMessage` (shown on the back when flipped).
 */
export const DEFAULT_PHOTO_MEMORIES: MemoryPhotoEntry[] = [
  {
    id: 'fireside-letter',
    src: '/src/assets/images/theme_fireside_letter_1797093677824.jpg',
    title: 'Sealed by Candlelight',
    dateLabel: 'Christmas 2026',
    backMessage:
      'Every word in your letter was written beside quiet warm lights—grateful for the laughs, patience, and real moments we shared this year.',
  },
  {
    id: 'evergreen-wreath',
    src: '/src/assets/images/theme_evergreen_wreath_1797093677271.jpg',
    title: 'Evergreen & Warm Wishes',
    dateLabel: 'Winter Keepsake',
    backMessage:
      'Like fresh pine that stays green even in winter, thank you for being someone steady and true through every season.',
  },
  {
    id: 'starlight-village',
    src: '/src/assets/images/theme_starlight_village_1797093677938.jpg',
    title: 'Under the Same Starlight',
    dateLabel: 'Holiday Night',
    backMessage:
      'No matter how busy life gets or how far apart the miles feel, may this season always bring warmth back to your doorstep.',
  },
];

export function formatVisitorName(rawName: string): string {
  const cleaned = rawName.trim().replace(/\s+/g, ' ');
  if (!cleaned) return '';
  return cleaned
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

export function findDedicatedGreeting(rawName: string): DedicatedMessageEntry | null {
  const normalized = rawName
    .replace(/\./g, '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
  if (!normalized) return null;

  return (
    FRIENDS_MESSAGES.find((entry) =>
      entry.names.some(
        (allowed) =>
          allowed
            .replace(/\./g, '')
            .trim()
            .replace(/\s+/g, ' ')
            .toLowerCase() === normalized
      )
    ) ?? null
  );
}

/**
 * HEARTFELT GENERAL MESSAGES (3 WARM VARIATIONS):
 * Shown to anyone whose name is not listed in `FRIENDS_MESSAGES` above,
 * giving every visitor one of three warm, sincere Christmas letters.
 */
const GENERAL_GREETING_VARIATIONS: Array<{
  headline: string;
  paragraphs: string[];
  closing: string;
  seal: WaxSealId;
}> = [
  {
    headline: 'Warm Christmas Greetings to You',
    paragraphs: [
      'Wishing you a Christmas filled with genuine warmth, gentle moments, and the quiet comfort of being surrounded by the people and memories that mean the most to you.',
      'May this season slow down the rush of the year just enough for you to breathe deeply, smile often, and feel truly appreciated for everything you do.',
      'Here is to peaceful nights, bright mornings, and a wonderful new year waiting just ahead.',
    ],
    closing: 'Sending warm Christmas greetings,',
    seal: 'star',
  },
  {
    headline: 'May Your Christmas Shine Bright & Peaceful',
    paragraphs: [
      'As the year comes to a close, I wanted to send heartfelt holiday wishes your way—hoping your home feels cozy, your heart feels light, and joy finds you in every little moment.',
      'Whether this season finds you celebrating around a lively table or enjoying a quiet evening by the lights, may you feel warmth, kindness, and genuine peace.',
      'Wishing you strength, laughter, and bright new beginnings in the year to come.',
    ],
    closing: 'With warm holiday wishes,',
    seal: 'pine',
  },
  {
    headline: 'Peace, Warmth & Bright Wishes This Season',
    paragraphs: [
      'May this Christmas wrap you in comfort and bring gentle happiness to your heart. Seasons like this are meant for pausing, sharing kindness, and carrying hope forward.',
      'I hope your days ahead are filled with good company, meaningful conversations, and moments that stay warm in your memory long after the lights come down.',
      'Wishing you and the people you care about a truly blessed Christmas and a joyful new year.',
    ],
    closing: 'Warmly this Christmas,',
    seal: 'bell',
  },
];

export function buildGeneralChristmasGreeting(rawName: string): DedicatedMessageEntry {
  const formatted = formatVisitorName(rawName) || 'Friend';
  const nameScore = formatted
    .split('')
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const chosen = GENERAL_GREETING_VARIATIONS[nameScore % GENERAL_GREETING_VARIATIONS.length];

  return {
    names: [formatted.toLowerCase()],
    salutation: `Dear ${formatted},`,
    headline: chosen.headline,
    paragraphs: chosen.paragraphs,
    closing: chosen.closing,
    signature: 'Kent Ivan',
    seal: chosen.seal,
  };
}

export function resolveGreetingForVisitor(rawName: string): {
  message: DedicatedMessageEntry;
  isDedicated: boolean;
} {
  const dedicated = findDedicatedGreeting(rawName);
  if (dedicated) {
    return { message: dedicated, isDedicated: true };
  }
  return {
    message: buildGeneralChristmasGreeting(rawName),
    isDedicated: false,
  };
}
