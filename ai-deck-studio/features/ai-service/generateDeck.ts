// ============================================================
// features/ai-service/generateDeck.ts
// Calls the AI API and returns a validated DeckOutput.
// Phase 5 will implement the full service with Zod validation.
// ============================================================

import type { UserInput } from '@/types/form';
import type { DeckOutput } from '@/types/deck';

/**
 * Generates a deck from user input by calling the AI API route.
 * Throws on network errors or invalid AI responses.
 * Phase 5 stub — replace with real implementation.
 */
export async function generateDeck(input: UserInput): Promise<DeckOutput> {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      (error as { message?: string }).message ?? 'Generation failed',
    );
  }

  return response.json() as Promise<DeckOutput>;
}
