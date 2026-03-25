import type { HashtagItem } from './types';

export const HASHTAG_LIST: HashtagItem[] = [
  { id: 1, name: '#High-performing', slug: 'high-performing' },
  { id: 2, name: '#BE PROFESSIONAL', slug: 'be-professional' },
  { id: 3, name: '#BE OPTIMISTIC', slug: 'be-optimistic' },
  { id: 4, name: '#BE A TEAM', slug: 'be-a-team' },
  { id: 5, name: '#THINK OUTSIDE THE BOX', slug: 'think-outside-the-box' },
  { id: 6, name: '#GET RISKY', slug: 'get-risky' },
  { id: 7, name: '#GO FAST', slug: 'go-fast' },
  { id: 8, name: '#WASSHOI', slug: 'wasshoi' },
];

export const MAX_TITLE_LENGTH = 100;
export const MAX_IMAGES = 5;
export const MAX_IMAGE_SIZE_MB = 5;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;
export const MAX_HASHTAGS = 5;
export const SEARCH_DEBOUNCE_MS = 300;
export const MAX_SEARCH_RESULTS = 10;

export const HERO_BADGE_LEVELS = [
  'New Hero',
  'Rising Hero',
  'Super Hero',
  'Legend Hero',
] as const;

export const KUDOS_FEED_PAGE_SIZE = 10;
export const HIGHLIGHT_PAGE_SIZE = 50;
export const SPOTLIGHT_SEARCH_DEBOUNCE_MS = 300;
export const MAX_ACTIVITY_LOG_ITEMS = 50;

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
] as const;
