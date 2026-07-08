'use client';

// ============================================================
// app/(shell)/page.tsx
// Dashboard page — the "/" route.
// Hydrates decks from localStorage, shows hero + stats + grid.
// ============================================================

import { useCallback } from 'react';
import { HeroSection }  from '@/components/dashboard/HeroSection';
import { QuickStats }   from '@/components/dashboard/QuickStats';
import { RecentDecks }  from '@/components/dashboard/RecentDecks';
import { useDeck }      from '@/hooks/useDeck';

export default function DashboardPage() {
  const { decks, deleteDeck } = useDeck();

  const handleDelete = useCallback(
    (id: string) => {
      if (confirm('Delete this deck? This cannot be undone.')) {
        deleteDeck(id);
      }
    },
    [deleteDeck],
  );

  return (
    <div className="px-6 py-8 max-w-6xl mx-auto space-y-6 w-full">
      {/* Hero */}
      <HeroSection />

      {/* Quick stats — only shown after first deck created */}
      {decks.length > 0 && <QuickStats decks={decks} />}

      {/* Recent decks grid */}
      <RecentDecks decks={decks} onDelete={handleDelete} />
    </div>
  );
}
