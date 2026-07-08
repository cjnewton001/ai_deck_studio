// ============================================================
// utils/slideDefaults.ts
// Provides default/fallback content for each slide type.
// Used when regenerating a single slide or on parse failures.
// ============================================================

import type { SlideType } from '@/types/deck';

interface SlideDefault {
  title: string;
  body: string;
}

/**
 * Fallback content keyed by slide type.
 * These are placeholders — the AI always overrides them.
 */
export const SLIDE_DEFAULTS: Record<SlideType, SlideDefault> = {
  hook: {
    title: 'You need to know about this AI tool',
    body: 'It changes everything about how you work.',
  },
  problem: {
    title: 'The Problem',
    body: 'Describe the pain point your audience faces every day.',
  },
  solution: {
    title: 'The Solution',
    body: 'Introduce how this tool solves the problem.',
  },
  features: {
    title: 'Key Features',
    body: '• Feature one\n• Feature two\n• Feature three',
  },
  benefits: {
    title: 'Why It Helps You',
    body: 'Explain the real-world benefits for the target audience.',
  },
  'use-cases': {
    title: 'How People Use It',
    body: 'Real examples of who uses this and why.',
  },
  comparison: {
    title: 'How It Compares',
    body: 'Better than the alternatives in these key ways.',
  },
  pricing: {
    title: 'How Much Does It Cost?',
    body: 'Free tier available. Paid plans start at $X/mo.',
  },
  'fun-fact': {
    title: 'Did You Know?',
    body: 'An interesting fact about this tool or the problem it solves.',
  },
  'why-it-matters': {
    title: 'Why This Matters',
    body: 'The bigger picture — why this tool is important right now.',
  },
  cta: {
    title: 'Try It Today',
    body: 'Link in bio. Free to get started.',
  },
  follow: {
    title: 'Follow for More',
    body: 'I review AI tools every week. Follow so you never miss one.',
  },
};

/**
 * Returns default content for a given slide type.
 */
export function getSlideDefault(type: SlideType): SlideDefault {
  return SLIDE_DEFAULTS[type];
}
