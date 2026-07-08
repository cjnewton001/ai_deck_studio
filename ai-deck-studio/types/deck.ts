// ============================================================
// types/deck.ts
// Single source of truth for all deck and slide data shapes.
// Every module that deals with deck data imports from here.
// ============================================================

/**
 * All possible slide types the AI can choose from.
 * The AI selects the best sequence — we never enforce a fixed order.
 */
export type SlideType =
  | 'hook'
  | 'problem'
  | 'solution'
  | 'features'
  | 'benefits'
  | 'use-cases'
  | 'comparison'
  | 'pricing'
  | 'fun-fact'
  | 'why-it-matters'
  | 'cta'
  | 'follow';

/**
 * A single slide in a deck.
 */
export interface Slide {
  /** Unique identifier (client-generated) */
  id: string;
  /** Slide type chosen by the AI */
  type: SlideType;
  /** Short headline / title text */
  title: string;
  /** Body / supporting text */
  body: string;
  /** Optional: override the template used for this slide */
  templateOverride?: string;
}

/**
 * The full output returned by the AI service.
 * This is what gets stored in state and drives the entire editor.
 */
export interface DeckOutput {
  /** Deck title (used for file naming on export) */
  title: string;
  /** Suggested caption for TikTok/Instagram */
  caption: string;
  /** Suggested hashtags */
  hashtags: string[];
  /** Ordered list of slides */
  slides: Slide[];
}

/**
 * Stored deck = DeckOutput + metadata added by the client.
 */
export interface StoredDeck extends DeckOutput {
  /** Client-generated UUID */
  id: string;
  /** ISO timestamp of creation */
  createdAt: string;
  /** The original user inputs that generated this deck */
  sourceInput: import('./form').UserInput;
}
