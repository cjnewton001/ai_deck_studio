// ============================================================
// hooks/useExport.ts
// Hook for managing PNG export state and progress.
// Phase 7 will wire this to the real exportSlides service.
// ============================================================

'use client';

import { useState, useCallback, useRef } from 'react';

interface ExportState {
  isExporting: boolean;
  progress: number;       // 0–100
  currentSlide: number;
  totalSlides: number;
  error: string | null;
}

const initialState: ExportState = {
  isExporting: false,
  progress: 0,
  currentSlide: 0,
  totalSlides: 0,
  error: null,
};

export function useExport() {
  const [state, setState] = useState<ExportState>(initialState);
  const slideRefs = useRef<Map<string, HTMLElement>>(new Map());

  const registerSlideRef = useCallback(
    (slideId: string, element: HTMLElement | null) => {
      if (element) {
        slideRefs.current.set(slideId, element);
      } else {
        slideRefs.current.delete(slideId);
      }
    },
    [],
  );

  const exportAll = useCallback(
    async (slideIds: string[], deckTitle: string) => {
      const { exportElementAsPng } = await import(
        '@/features/export/exportSlides'
      );

      setState({
        isExporting: true,
        progress: 0,
        currentSlide: 0,
        totalSlides: slideIds.length,
        error: null,
      });

      try {
        for (let i = 0; i < slideIds.length; i++) {
          const id = slideIds[i];
          const el = slideRefs.current.get(id);
          if (!el) continue;

          const filename = `${deckTitle}-slide-${String(i + 1).padStart(2, '0')}`;
          await exportElementAsPng(el, filename);

          setState((prev) => ({
            ...prev,
            currentSlide: i + 1,
            progress: Math.round(((i + 1) / slideIds.length) * 100),
          }));

          await new Promise((r) => setTimeout(r, 100));
        }
      } catch (err) {
        setState((prev) => ({
          ...prev,
          error: err instanceof Error ? err.message : 'Export failed',
        }));
      } finally {
        setState((prev) => ({ ...prev, isExporting: false }));
      }
    },
    [],
  );

  const reset = useCallback(() => setState(initialState), []);

  return { ...state, registerSlideRef, exportAll, reset };
}
