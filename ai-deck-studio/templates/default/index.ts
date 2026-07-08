// ============================================================
// templates/default/index.ts
// The default "Dark Futuristic" slide template.
// This is the MVP template — all slides use this unless overridden.
// ============================================================

import type { SlideTemplate } from '@/types/template';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '@/lib/constants';

export const defaultTemplate: SlideTemplate = {
  id: 'default-dark',
  name: 'Dark Futuristic',
  description:
    'A sleek dark theme with neon-green accents. Inspired by Linear, Vercel, and Raycast.',
  colors: {
    background: '#090909',
    surface: '#111111',
    accent: '#00FF88',
    text: '#FFFFFF',
    textSecondary: '#888888',
  },
  typography: {
    fontFamily: "'Inter', 'system-ui', sans-serif",
    titleSize: '3.5rem',
    bodySize: '1.5rem',
    labelSize: '0.875rem',
    titleWeight: 700,
    bodyWeight: 400,
  },
  defaultLayout: 'centered',
  layoutOverrides: {
    hook: 'top-heavy',
    cta: 'centered',
    follow: 'centered',
    features: 'top-heavy',
    'use-cases': 'top-heavy',
    comparison: 'top-heavy',
  },
  canvas: {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
  },
  showTypeLabel: true,
  accentStyle: 'glow',
};

export default defaultTemplate;
