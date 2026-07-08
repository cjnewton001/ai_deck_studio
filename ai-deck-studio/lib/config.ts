// ============================================================
// lib/config.ts
// Environment variables and feature flags.
// Always read env vars through this module — never access
// process.env directly in components or features.
// ============================================================

/**
 * The Google Gemini API key.
 * Must be set in .env.local as GEMINI_API_KEY.
 * Only accessible server-side (no NEXT_PUBLIC_ prefix).
 */
export const GEMINI_API_KEY = process.env.GEMINI_API_KEY ?? '';

/**
 * Gemini model to use for deck generation.
 * Can be overridden via environment variable.
 */
export const GEMINI_MODEL = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash';

/**
 * Maximum tokens for a single generation request.
 */
export const GEMINI_MAX_TOKENS = Number(process.env.GEMINI_MAX_TOKENS ?? 2000);

/**
 * Temperature for AI generation (0 = deterministic, 1 = creative).
 * Default 0.7 balances creativity with coherence.
 */
export const GEMINI_TEMPERATURE = Number(process.env.GEMINI_TEMPERATURE ?? 0.7);

// ── Feature Flags ──────────────────────────────────────────────────────────

/**
 * When true, the app uses a mock AI response instead of calling OpenAI.
 * Useful for development without burning API credits.
 * Set NEXT_PUBLIC_MOCK_AI=true in .env.local to enable.
 */
export const MOCK_AI = process.env.NEXT_PUBLIC_MOCK_AI === 'true';

/**
 * App base URL — used for absolute URL construction in server components.
 */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
