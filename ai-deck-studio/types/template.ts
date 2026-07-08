// ============================================================
// types/template.ts
// Defines the shape of a visual slide template.
// Templates are pure data — they describe how a slide looks,
// not how it behaves. The renderer reads these at render-time.
// ============================================================

import type { SlideType } from './deck';

/**
 * A color token used inside a template.
 * All colors are CSS color strings (hex, hsl, rgb, etc.)
 */
export interface ColorToken {
  background: string;
  surface: string;
  accent: string;
  text: string;
  textSecondary: string;
}

/**
 * Typography settings for a template.
 */
export interface TypographyConfig {
  fontFamily: string;
  titleSize: string;   // e.g. "3rem"
  bodySize: string;    // e.g. "1.25rem"
  labelSize: string;   // e.g. "0.875rem"
  titleWeight: number; // e.g. 700
  bodyWeight: number;  // e.g. 400
}

/**
 * Layout configuration — how content is arranged on the canvas.
 */
export type LayoutVariant =
  | 'centered'       // Title + body centered vertically
  | 'top-heavy'      // Title large at top, body smaller below
  | 'split'          // Left-right or top-bottom split
  | 'full-bleed';    // Content fills the entire canvas

/**
 * Per-slide-type layout override.
 * A template can specify a different layout for different slide types.
 */
export type SlideLayoutMap = Partial<Record<SlideType, LayoutVariant>>;

/**
 * A complete visual template definition.
 * Templates are registered in templates/ and referenced by ID.
 */
export interface SlideTemplate {
  /** Unique identifier, e.g. "default-dark" */
  id: string;
  /** Human-readable name shown in the UI */
  name: string;
  /** Short description for the template picker */
  description: string;
  /** Color palette */
  colors: ColorToken;
  /** Typography */
  typography: TypographyConfig;
  /** Default layout for all slides */
  defaultLayout: LayoutVariant;
  /** Per-type layout overrides */
  layoutOverrides?: SlideLayoutMap;
  /** Canvas dimensions in pixels (export resolution) */
  canvas: {
    width: number;
    height: number;
  };
  /** Whether to show the slide-type label badge */
  showTypeLabel: boolean;
  /** Accent decoration style */
  accentStyle: 'line' | 'glow' | 'badge' | 'none';
}
