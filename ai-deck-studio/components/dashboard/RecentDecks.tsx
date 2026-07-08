'use client';

// ============================================================
// components/dashboard/RecentDecks.tsx
// The "Recent Decks" section — grid + section header.
// ============================================================

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Layers, ArrowRight } from 'lucide-react';
import { DeckCard } from './DeckCard';
import { EmptyState } from './EmptyState';
import type { StoredDeck } from '@/types/deck';

interface RecentDecksProps {
  decks: StoredDeck[];
  onDelete: (id: string) => void;
}

export function RecentDecks({ decks, onDelete }: RecentDecksProps) {
  return (
    <section aria-labelledby="recent-decks-heading">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex items-center justify-between mb-4"
      >
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-gray-600" />
          <h2
            id="recent-decks-heading"
            className="text-sm font-semibold text-white"
          >
            Recent Decks
          </h2>
          {decks.length > 0 && (
            <span className="text-xs text-gray-600 bg-white/[0.05] border border-white/[0.07] px-2 py-0.5 rounded-full">
              {decks.length}
            </span>
          )}
        </div>

        {decks.length > 0 && (
          <Link
            href="/decks"
            className="flex items-center gap-1 text-xs text-gray-600 hover:text-[#00FF88] transition-colors group"
          >
            View all
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        )}
      </motion.div>

      {/* Grid or empty state */}
      {decks.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {decks.map((deck, i) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              index={i}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}
