// ============================================================
// hooks/useSlideEditor.ts
// Hook for editing individual slides within an active deck.
// Phase 6 will extend this with regeneration logic.
// ============================================================

'use client';

import { useState, useCallback } from 'react';
import type { Slide, DeckOutput } from '@/types/deck';

export function useSlideEditor(initialDeck: DeckOutput | null) {
  const [deck, setDeck] = useState<DeckOutput | null>(initialDeck);

  const updateSlide = useCallback(
    (slideId: string, updates: Partial<Pick<Slide, 'title' | 'body'>>) => {
      setDeck((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          slides: prev.slides.map((s) =>
            s.id === slideId ? { ...s, ...updates } : s,
          ),
        };
      });
    },
    [],
  );

  const replaceSlide = useCallback((slideId: string, newSlide: Slide) => {
    setDeck((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        slides: prev.slides.map((s) => (s.id === slideId ? newSlide : s)),
      };
    });
  }, []);

  const moveSlide = useCallback((fromIndex: number, toIndex: number) => {
    setDeck((prev) => {
      if (!prev) return prev;
      const slides = [...prev.slides];
      const [removed] = slides.splice(fromIndex, 1);
      slides.splice(toIndex, 0, removed);
      return { ...prev, slides };
    });
  }, []);

  const deleteSlide = useCallback((slideId: string) => {
    setDeck((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        slides: prev.slides.filter((s) => s.id !== slideId),
      };
    });
  }, []);

  return { deck, setDeck, updateSlide, replaceSlide, moveSlide, deleteSlide };
}
