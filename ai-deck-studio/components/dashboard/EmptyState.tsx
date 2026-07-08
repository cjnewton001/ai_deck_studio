'use client';

// ============================================================
// components/dashboard/EmptyState.tsx
// Shown when the user has no decks yet.
// ============================================================

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Layers } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const EXAMPLE_TOOLS = [
  'ChatGPT', 'Midjourney', 'Perplexity', 'Claude', 'Runway', 'ElevenLabs',
];

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative rounded-xl border border-dashed border-white/[0.1] bg-[#111111]/50 flex flex-col items-center justify-center text-center py-16 px-8 overflow-hidden"
    >
      {/* Subtle center glow */}
      <div
        aria-hidden
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div
          className="w-64 h-64 rounded-full blur-[80px]"
          style={{ background: 'radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Icon cluster */}
        <div className="relative mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#00FF88]/8 border border-[#00FF88]/15 flex items-center justify-center">
            <Layers className="w-7 h-7 text-[#00FF88]/60" />
          </div>
          <div className="absolute -top-1 -right-1 w-5 h-5 rounded-lg bg-[#111111] border border-white/10 flex items-center justify-center">
            <Sparkles className="w-2.5 h-2.5 text-[#00FF88]" />
          </div>
        </div>

        <h2 className="text-lg font-semibold text-white mb-2">
          No decks yet
        </h2>
        <p className="text-gray-500 text-sm max-w-xs mb-6 leading-relaxed">
          Create your first AI-powered carousel deck. Pick an AI tool and we'll
          generate slides in seconds.
        </p>

        {/* Example tool pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-7 max-w-sm">
          {EXAMPLE_TOOLS.map((tool) => (
            <span
              key={tool}
              className="text-xs text-gray-600 bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 rounded-full"
            >
              {tool}
            </span>
          ))}
          <span className="text-xs text-gray-700 px-2.5 py-1">+ many more</span>
        </div>

        <Link href="/create">
          <Button size="md" variant="primary" className="group">
            Create Your First Deck
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
