'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Loader2 } from 'lucide-react';
import { useDeck } from '@/hooks/useDeck';
import { SlideCanvas } from '@/features/slide-renderer/SlideCanvas';
import { Button } from '@/components/ui/Button';
import { exportAllSlides } from '@/features/export/exportSlides';
import { useRouter } from 'next/navigation';

export default function DeckPageClient({ id }: { id: string }) {
  const { decks } = useDeck();
  const deck = useMemo(() => decks.find((d) => d.id === id), [decks, id]);
  const [isExporting, setIsExporting] = useState(false);
  const router = useRouter();

  if (!deck) {
    return (
      <div className="min-h-screen bg-[#090909] flex flex-col items-center justify-center">
        <h1 className="text-xl text-white mb-4">Deck not found</h1>
        <Button onClick={() => router.push('/')} variant="primary">
          Return to Dashboard
        </Button>
      </div>
    );
  }

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const elements = Array.from(document.querySelectorAll('.slide-canvas-element')) as HTMLElement[];
      await exportAllSlides(elements, deck.title);
    } catch (err) {
      console.error('Export failed', err);
      alert('Failed to export slides.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090909] flex flex-col">
      <header className="h-14 border-b border-white/[0.06] bg-[#090909]/80 backdrop-blur-xl flex items-center justify-between px-5 sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Link>
          <div className="w-px h-4 bg-white/[0.08]" />
          <h1 className="text-sm font-semibold text-white truncate max-w-xs">{deck.title}</h1>
        </div>

        <Button
          onClick={handleExport}
          disabled={isExporting}
          variant="primary"
          size="sm"
          className="gap-2"
        >
          {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
          {isExporting ? 'Exporting...' : 'Export PNGs'}
        </Button>
      </header>

      <main className="flex-1 overflow-x-auto p-8">
        <div className="flex gap-8 w-max mx-auto pb-8">
          {deck.slides.map((slide, index) => (
            <div key={slide.id} className="flex flex-col gap-3">
              <span className="text-xs text-gray-500 font-mono pl-2">Slide {index + 1}</span>
              <div className="w-[300px] sm:w-[360px] md:w-[400px] shrink-0 shadow-2xl rounded-xl overflow-hidden ring-1 ring-white/10">
                <SlideCanvas slide={slide} />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
