export type VibeCategoryId =
  | 'music'
  | 'movies'
  | 'dramas'
  | 'study'
  | 'hobbies'
  | 'campus';

export interface VibeCategory {
  id: VibeCategoryId;
  name: string;
  preview: string;
  tags: string[];
}

export const VIBE_CATEGORIES: VibeCategory[] = [
  {
    id: 'music',
    name: 'Music',
    preview: 'Lo-Fi & Chill, Indie/Alt Rock',
    tags: [
      'Lo-Fi & Chill',
      'Indie/Alt Rock',
      'Tollywood OSTs',
      'Bollywood 2000s',
      'K-Pop',
      'Synthwave',
      'Classical Carnatic',
      'Hip-Hop / DHH',
      'Acoustic Covers',
      'EDM / House',
      'Late-Night Jazz',
      'Metal / Rock',
      'A.R. Rahman',
      'Anirudh Vibes',
      'Taylor Swift',
      'Arctic Monkeys',
      'Weeknd / R&B',
      'Instrumental Study',
    ],
  },
  {
    id: 'movies',
    name: 'Movies',
    preview: 'Sci-Fi & Mind-Benders, Psycholo...',
    tags: [
      'Sci-Fi & Mind-Benders',
      'Psychological Thrillers',
      'Tollywood Mass',
      'Studio Ghibli',
      'A24 Indie',
      'Marvel / DC',
      'Rom-Coms',
      'Horror & Supernatural',
      'Christopher Nolan',
      'Malayalam Cinema',
      'Tamil Thrillers',
      'Documentaries',
      'Classic 90s',
      'Action & Heist',
      'Mystery Whodunits',
      'Stand-up Specials',
      'Cinematography Buff',
      'Letterboxd Reviewer',
    ],
  },
  {
    id: 'dramas',
    name: 'Dramas & Series',
    preview: 'K-Dramas, C-Dramas',
    tags: [
      'K-Dramas',
      'C-Dramas',
      'Anime (Shonen/Seinen)',
      'Sitcoms (Office/Friends)',
      'Sci-Fi Series',
      'Crime & Detective',
      'Fantasy Epics',
      'Korean Variety',
      'Hindi Web Series',
      'True Crime',
      'Medical/Legal Dramas',
      'Slice of Life',
      'Cyberpunk / Dystopian',
      'Historical Dramas',
      'Animated Sitcoms',
      'Mini-Series Binges',
      'Spoiler-Free Theories',
      'Rewatch Comfort Shows',
    ],
  },
  {
    id: 'study',
    name: 'Study & Academics',
    preview: 'Coding & DSA, AI/ML & Tech',
    tags: [
      'Coding & DSA',
      'AI/ML & Tech',
      'Web / App Dev',
      'Competitive Programming',
      'GATE / GRE Prep',
      'Placement Grind',
      'Aero & Robotics',
      'Cybersecurity / CTF',
      'UI/UX Design',
      'Cloud & DevOps',
      'Midnight Exam Cram',
      'Pomodoro Partner',
      'Research & Papers',
      'Open Source',
      'Startups & Product',
      'Finance & Quant',
      'Hardware & IoT',
      'Hackathon Team-Up',
    ],
  },
  {
    id: 'hobbies',
    name: 'Hobbies & Gaming',
    preview: 'Valorant, BGMI',
    tags: [
      'Valorant',
      'BGMI',
      'Chess.com',
      'Cricket Fanatic',
      'Football / FIFA',
      'Photography',
      'Sketching & Art',
      'Gym & Fitness',
      'Badminton',
      'F1 Racing',
      'Guitar / Vocals',
      'Reading Fiction',
      'Journaling',
      'Cooking / Baking',
      'Solo Travel',
      'Esports Watchparty',
      'Board Games',
      'Meme Curation',
    ],
  },
  {
    id: 'campus',
    name: 'Campus & Vibes',
    preview: 'Night Owl, Coffee Addict',
    tags: [
      'Night Owl',
      'Coffee Addict',
      'Irani Chai Lover',
      'Canteen Crew',
      'Library Regular',
      'Dundigal Bus Commuter',
      'Hostel Midnight Talks',
      'Consortium Fest Squad',
      'Introvert Friendly',
      'Deep 2AM Convos',
      'Zero Small Talk',
      'Sarcasm & Banter',
      'Bookshop Wanderer',
      'Rainy Day Walker',
      'Overthinker Club',
      'Wholesome Chaos',
      'Playlist Curator',
      'Sunset Chaser',
    ],
  },
];

export const IARE_DEPARTMENTS = [
  'CSE',
  'CSM (AI & ML)',
  'CSD (Data Science)',
  'CSIT',
  'IT',
  'ECE',
  'EEE',
  'AERO',
  'MECH',
  'CIVIL',
  'MBA',
];

const ADJECTIVES = [
  'Velvet',
  'Midnight',
  'Amber',
  'Solar',
  'Indigo',
  'Neon',
  'Cobalt',
  'Quiet',
  'Aero',
  'Paper',
  'Lunar',
  'Prism',
];

const NOUNS = [
  'Synthwave',
  'Chai Fox',
  'Nightingale',
  'Transit',
  'Comet',
  'Voyager',
  'Sparrow',
  'Orbit',
  'Starling',
  'Cipher',
  'Drifter',
  'Monsoon',
];

export function generateAlias(): string {
  const adj = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const num = Math.floor(10 + Math.random() * 89);
  return `${adj} ${noun} #${num}`;
}

export type ShoutoutCategory = 'Music' | 'Study' | 'Campus' | 'Dramas';

export interface ShoutoutReply {
  id: string;
  alias: string;
  text: string;
  timeAgo: string;
}

export interface ShoutoutPost {
  id: string;
  category: ShoutoutCategory;
  text: string;
  alias: string;
  createdAt: number;
  timeAgo: string;
  tinted?: boolean;
  reactions: {
    heart: number;
    fire: number;
    laugh: number;
    hands: number;
  };
  userReactions: string[];
  replies: ShoutoutReply[];
  flagged?: boolean;
}

export const INITIAL_SHOUTOUTS: ShoutoutPost[] = [
  {
    id: 'sh-1',
    category: 'Dramas',
    text: 'Hello IARE! How many of you actually got connected on Drop Night last week? Just finished Weak Hero Class 2 and need someone to rant with.',
    alias: 'Midnight Chai Fox #34',
    createdAt: Date.now() - 29 * 60 * 1000,
    timeAgo: '29m ago',
    reactions: { heart: 4, fire: 2, laugh: 1, hands: 3 },
    userReactions: [],
    replies: [
      {
        id: 'rep-1',
        alias: 'Aero Orbit #18',
        text: 'Matched with 2 people during the 22:00 drop! Both had K-Dramas boosted.',
        timeAgo: '14m ago',
      },
    ],
  },
  {
    id: 'sh-2',
    category: 'Music',
    text: 'Late night Dundigal rain + Anirudh acoustic playlist + DSA revision hits different. Drop your 2 AM focus tracks below!',
    alias: 'Midnight Nightingale #59',
    createdAt: Date.now() - 3 * 60 * 60 * 1000,
    timeAgo: '3h ago',
    tinted: true,
    reactions: { heart: 7, fire: 5, laugh: 0, hands: 4 },
    userReactions: [],
    replies: [
      {
        id: 'rep-2',
        alias: 'Velvet Synthwave #42',
        text: 'A.R. Rahman instrumental lo-fi mixes carry every mid-sem night.',
        timeAgo: '1h ago',
      },
    ],
  },
  {
    id: 'sh-3',
    category: 'Study',
    text: 'Anyone grinding Blind 75 + OS notes before placements? Turn on SOS Study Mode tonight at 21:30 for a synced 25/5 Pomodoro block.',
    alias: 'Cobalt Cipher #77',
    createdAt: Date.now() - 5 * 60 * 60 * 1000,
    timeAgo: '5h ago',
    reactions: { heart: 5, fire: 6, laugh: 1, hands: 5 },
    userReactions: [],
    replies: [],
  },
  {
    id: 'sh-4',
    category: 'Campus',
    text: 'Hot take: IARE canteen samosa + Irani chai after 4th hour lab is undefeated. Debate me in Drop Hours.',
    alias: 'Amber Transit #69',
    createdAt: Date.now() - 8 * 60 * 60 * 1000,
    timeAgo: '8h ago',
    tinted: true,
    reactions: { heart: 11, fire: 8, laugh: 4, hands: 6 },
    userReactions: [],
    replies: [],
  },
];

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export const INITIAL_POLL_OPTIONS: PollOption[] = [
  { id: 'sem', label: 'Stressed (Mid-sems)', votes: 4 },
  { id: 'happy', label: 'Vibing & happy af', votes: 3 },
  { id: 'chai', label: 'Craving Canteen Chai', votes: 6 },
  { id: 'bored', label: 'Bored — need a 2AM convo', votes: 9 },
];

export interface VibeCheckPrompt {
  id: string;
  question: string;
  optionA: string;
  optionB: string;
}

export const VIBE_CHECK_PROMPTS: VibeCheckPrompt[] = [
  {
    id: 'vc-1',
    question: '2 AM fuel of choice?',
    optionA: 'Hot Canteen Chai',
    optionB: 'Iced Cold Coffee',
  },
  {
    id: 'vc-2',
    question: 'Dundigal campus bus ride mood?',
    optionA: 'Window Seat + Lo-Fi',
    optionB: 'Backbench Chaos',
  },
  {
    id: 'vc-3',
    question: 'Exam week survival mode?',
    optionA: 'Synced Pomodoro Grinder',
    optionB: 'Last-Night One-Shot Hero',
  },
];

export interface SongSwapTrack {
  id: string;
  title: string;
  artist: string;
  vibe: string;
  freqs: number[];
}

export const SONG_SWAP_TRACKS: SongSwapTrack[] = [
  {
    id: 'tr-1',
    title: 'Midnight Campus Rain',
    artist: 'IARE Lo-Fi Tape · 30s Sync',
    vibe: 'Lo-Fi & Chill',
    freqs: [261.63, 329.63, 392.0, 493.88],
  },
  {
    id: 'tr-2',
    title: 'Dundigal Sunset Drive',
    artist: 'Synthwave Collective · 30s Sync',
    vibe: 'Synthwave',
    freqs: [220.0, 261.63, 329.63, 392.0],
  },
  {
    id: 'tr-3',
    title: 'Library 2nd Floor Focus',
    artist: 'Brown Noise & Rhodes · 30s Sync',
    vibe: 'Instrumental Study',
    freqs: [196.0, 246.94, 293.66, 369.99],
  },
];

export interface ChatMessage {
  id: string;
  sender: 'me' | 'peer' | 'system';
  text: string;
  timestamp: string;
  type?: 'text' | 'song' | 'vibecheck';
  meta?: {
    trackTitle?: string;
    trackArtist?: string;
    question?: string;
    myAnswer?: string;
    peerAnswer?: string;
  };
}

export interface SparkThread {
  id: string;
  peerAlias: string;
  matchScore: number;
  sharedTags: string[];
  daysRemaining: number;
  streakNights: number;
  messageCount: number;
  mutualRevealMe: boolean;
  mutualRevealPeer: boolean;
  peerHandle?: string;
  karmaGiven: boolean;
  muted: boolean;
  messages: ChatMessage[];
}

export const SIMULATED_PEERS = [
  {
    alias: 'Velvet Synthwave #42',
    tags: ['K-Dramas', 'Lo-Fi & Chill', 'Coding & DSA', 'Night Owl', 'Irani Chai Lover'],
    replies: [
      'Haha no way, you boosted that tag too? I thought nobody else at IARE stayed up past midnight for this.',
      'Honestly same! Mid-sems + placement prep has my sleep schedule completely inverted.',
      'Have you tried the Song Swap or Vibe Check yet? Drop a track!',
      'Wait that is actually a top-tier take. Definitely saving a Spark token for this convo.',
    ],
    handle: '@velvet_iare_42 (Instagram)',
  },
  {
    alias: 'Solar Voyager #19',
    tags: ['AI/ML & Tech', 'Sci-Fi & Mind-Benders', 'Valorant', 'Coffee Addict', 'Pomodoro Partner'],
    replies: [
      'Yo! 90%+ vibe match on the first queue — the weighted algorithm actually cooked today.',
      'Are you prepping for hackathons or just escaping assignments right now?',
      'Let us run a 25/5 Pomodoro block after a quick Vibe Check!',
      '15 messages already flew by. Down to unlock Mutual Reveal if you are!',
    ],
    handle: '@solar.voyager.hyd (Discord)',
  },
  {
    alias: 'Paper Monsoon #81',
    tags: ['Tollywood OSTs', 'Anime (Shonen/Seinen)', 'Canteen Crew', 'Deep 2AM Convos', 'Web / App Dev'],
    replies: [
      'Hey! Love that we don’t have to do the awkward "which branch / which year" intro right away.',
      'Dundigal evenings hit different when you have a good playlist going.',
      'Okay real question — Canteen Chai or Iced Cold Coffee during 2 AM study sessions?',
      'This is way better than random roulette sites. Zero bots, actually chill.',
    ],
    handle: '@papermonsoon.dev (GitHub / IG)',
  },
];

export interface ModerationReport {
  id: string;
  reportedAlias: string;
  reporterAlias: string;
  reason: string;
  createdAt: string;
  status: 'pending' | 'confirmed' | 'dismissed';
  strikesAfter: number;
  encryptedHash: string;
  decryptedSnapshot: { sender: string; text: string; time: string }[];
}

export const INITIAL_REPORTS: ModerationReport[] = [
  {
    id: 'RPT-4091',
    reportedAlias: 'Neon Drifter #88',
    reporterAlias: 'Quiet Starling #12',
    reason: 'Repeated PII solicitation (asked for roll number & Instagram within 60s)',
    createdAt: '18m ago',
    status: 'pending',
    strikesAfter: 1,
    encryptedHash: 'aes256gcm:8f4a9c...e12b',
    decryptedSnapshot: [
      { sender: 'Quiet Starling #12', text: 'Hey! Cool that we both like Lo-Fi & Chill.', time: '21:14' },
      { sender: 'Neon Drifter #88', text: 'skip the chat tell me your roll number and insta id fast', time: '21:14' },
      { sender: 'System Guard', text: 'PII Leak Nudge triggered — early identity request flagged.', time: '21:14' },
    ],
  },
  {
    id: 'RPT-4087',
    reportedAlias: 'Indigo Cipher #63',
    reporterAlias: 'Aero Sparrow #29',
    reason: 'Hostile language / bypassed pre-send filter attempt',
    createdAt: '2h ago',
    status: 'pending',
    strikesAfter: 2,
    encryptedHash: 'aes256gcm:3d71bc...a09f',
    decryptedSnapshot: [
      { sender: 'Aero Sparrow #29', text: 'Not really into that topic, gonna head back to lobby.', time: '21:03' },
      { sender: 'Indigo Cipher #63', text: '[REDACTED BY PRE-SEND FILTER — 3rd blocked attempt]', time: '21:03' },
    ],
  },
];
