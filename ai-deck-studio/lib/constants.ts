// ============================================================
// lib/constants.ts
// Application-wide constants.
// Keep magic strings and numbers here — never inline them.
// ============================================================

/** Application display name */
export const APP_NAME = 'AI Deck Studio' as const;

/** Application version (keep in sync with package.json) */
export const APP_VERSION = '0.1.0' as const;

/** Default canvas dimensions for slide export */
export const CANVAS_WIDTH = 1080 as const;
export const CANVAS_HEIGHT = 1920 as const;

/** LocalStorage key for persisting decks between sessions */
export const STORAGE_KEY_DECKS = 'ai-deck-studio:decks' as const;

/** Maximum number of decks stored in localStorage */
export const MAX_STORED_DECKS = 20 as const;

/** Default export image quality (0–1, for JPEG) */
export const EXPORT_QUALITY = 1 as const;

/** Export pixel ratio multiplier (2 = retina) */
export const EXPORT_PIXEL_RATIO = 2 as const;

/** Audience labels shown in the form */
export const AUDIENCE_OPTIONS = [
  { value: 'students', label: 'Students' },
  { value: 'businesses', label: 'Businesses' },
  { value: 'creators', label: 'Creators' },
  { value: 'developers', label: 'Developers' },
] as const;

/** Tone labels shown in the form */
export const TONE_OPTIONS = [
  { value: 'educational', label: 'Educational' },
  { value: 'casual', label: 'Casual' },
  { value: 'professional', label: 'Professional' },
] as const;

/** Hook style labels shown in the form */
export const HOOK_STYLE_OPTIONS = [
  { value: 'question', label: 'Question' },
  { value: 'bold-claim', label: 'Bold Claim' },
  { value: 'statistic', label: 'Statistic' },
  { value: 'curiosity', label: 'Curiosity' },
] as const;

/** Slide count options shown in the form */
export const SLIDE_COUNT_OPTIONS = [
  { value: 'auto', label: 'Auto' },
  { value: '4', label: '4 Slides' },
  { value: '5', label: '5 Slides' },
  { value: '6', label: '6 Slides' },
  { value: '7', label: '7 Slides' },
  { value: '8', label: '8 Slides' },
] as const;

/** All valid slide types (mirrors the SlideType union in types/deck.ts) */
export const SLIDE_TYPES = [
  'hook',
  'problem',
  'solution',
  'features',
  'benefits',
  'use-cases',
  'comparison',
  'pricing',
  'fun-fact',
  'why-it-matters',
  'cta',
  'follow',
] as const;

/** Human-readable labels for each slide type */
export const SLIDE_TYPE_LABELS: Record<string, string> = {
  hook: 'Hook',
  problem: 'Problem',
  solution: 'Solution',
  features: 'Features',
  benefits: 'Benefits',
  'use-cases': 'Use Cases',
  comparison: 'Comparison',
  pricing: 'Pricing',
  'fun-fact': 'Fun Fact',
  'why-it-matters': 'Why It Matters',
  cta: 'Call to Action',
  follow: 'Follow',
};
