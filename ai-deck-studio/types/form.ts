// ============================================================
// types/form.ts
// User-facing input shape for the deck creation form.
// ============================================================

export type Audience = 'students' | 'businesses' | 'creators' | 'developers';

export type Tone = 'educational' | 'casual' | 'professional';

export type HookStyle = 'question' | 'bold-claim' | 'statistic' | 'curiosity';

export type SlideCountOption = 'auto' | '4' | '5' | '6' | '7' | '8';

/**
 * The full set of inputs collected from the user before AI generation.
 */
export interface UserInput {
  // ── Required ──────────────────────────────────────────────
  /** Name of the AI tool being showcased */
  toolName: string;

  // ── Optional ──────────────────────────────────────────────
  /** Official website URL */
  website?: string;
  /** One-line description to seed the AI */
  description?: string;

  // ── Selectors ─────────────────────────────────────────────
  /** Target audience for the deck */
  audience: Audience;
  /** Writing tone */
  tone: Tone;
  /** Style of the opening hook slide */
  hookStyle: HookStyle;
  /** How many slides to generate */
  slideCount: SlideCountOption;
}

/**
 * Default values for the form — used to initialise the form state.
 */
export const DEFAULT_USER_INPUT: UserInput = {
  toolName: '',
  website: '',
  description: '',
  audience: 'creators',
  tone: 'casual',
  hookStyle: 'curiosity',
  slideCount: 'auto',
};
