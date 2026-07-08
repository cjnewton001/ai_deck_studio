// ============================================================
// hooks/useDeck.ts
// Hook for managing the active deck in state and localStorage.
// Phase 4/5 will extend this with generation logic.
// ============================================================

'use client';

import { useState, useCallback, useEffect } from 'react';
import type { StoredDeck, DeckOutput } from '@/types/deck';
import type { UserInput } from '@/types/form';
import { STORAGE_KEY_DECKS, MAX_STORED_DECKS } from '@/lib/constants';

function loadDecks(): StoredDeck[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY_DECKS);
    return raw ? (JSON.parse(raw) as StoredDeck[]) : [];
  } catch {
    return [];
  }
}

function saveDecks(decks: StoredDeck[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY_DECKS, JSON.stringify(decks));
}

export function useDeck() {
  const [decks, setDecks] = useState<StoredDeck[]>([]);
  const [activeDeck, setActiveDeck] = useState<StoredDeck | null>(null);

  // Hydrate from localStorage on mount
  useEffect(() => {
    setDecks(loadDecks());
  }, []);

  const saveDeck = useCallback(
    (output: DeckOutput, input: UserInput): StoredDeck => {
      const newDeck: StoredDeck = {
        ...output,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        sourceInput: input,
      };

      setDecks((prev) => {
        const updated = [newDeck, ...prev].slice(0, MAX_STORED_DECKS);
        saveDecks(updated);
        return updated;
      });

      setActiveDeck(newDeck);
      return newDeck;
    },
    [],
  );

  const deleteDeck = useCallback((id: string) => {
    setDecks((prev) => {
      const updated = prev.filter((d) => d.id !== id);
      saveDecks(updated);
      return updated;
    });
    setActiveDeck((prev) => (prev?.id === id ? null : prev));
  }, []);

  const getDeckById = useCallback(
    (id: string): StoredDeck | undefined => decks.find((d) => d.id === id),
    [decks],
  );

  return {
    decks,
    activeDeck,
    setActiveDeck,
    saveDeck,
    deleteDeck,
    getDeckById,
  };
}
