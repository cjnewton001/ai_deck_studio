'use client';

// ============================================================
// components/dashboard/QuickStats.tsx
// Summary stats bar shown between hero and recent decks.
// ============================================================

import { motion } from 'framer-motion';
import { TrendingUp, Layers, ImageDown } from 'lucide-react';
import type { StoredDeck } from '@/types/deck';

interface QuickStatsProps {
  decks: StoredDeck[];
}

export function QuickStats({ decks }: QuickStatsProps) {
  const totalSlides = decks.reduce((sum, d) => sum + d.slides.length, 0);

  const stats = [
    {
      icon: TrendingUp,
      value: decks.length.toString(),
      label: 'Decks Created',
      accent: false,
    },
    {
      icon: Layers,
      value: totalSlides.toString(),
      label: 'Total Slides',
      accent: false,
    },
    {
      icon: ImageDown,
      value: (totalSlides * 2).toString() || '0',
      label: 'Exportable PNGs',
      accent: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="grid grid-cols-3 gap-3"
    >
      {stats.map(({ icon: Icon, value, label, accent }) => (
        <div
          key={label}
          className="rounded-xl border border-white/[0.07] bg-[#111111] px-4 py-4 flex items-center gap-3"
        >
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
              accent
                ? 'bg-[#00FF88]/10 border border-[#00FF88]/20'
                : 'bg-white/[0.05] border border-white/[0.08]'
            }`}
          >
            <Icon
              className={`w-4 h-4 ${accent ? 'text-[#00FF88]' : 'text-gray-500'}`}
            />
          </div>
          <div>
            <p className="text-xl font-bold text-white leading-tight">{value}</p>
            <p className="text-xs text-gray-600 leading-tight">{label}</p>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
