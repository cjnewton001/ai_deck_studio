'use client';

// ============================================================
// components/dashboard/DeckCard.tsx
// Card component for displaying a stored deck in the grid.
// ============================================================

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Layers, Calendar, Download, Pencil, Trash2, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { StoredDeck } from '@/types/deck';

interface DeckCardProps {
  deck: StoredDeck;
  index: number;
  onDelete?: (id: string) => void;
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

// Maps slide count to a visual width percentage for the mini preview bar
function getSlidePreviewWidths(count: number): number[] {
  return Array.from({ length: Math.min(count, 8) }, (_, i) =>
    30 + Math.random() * 40,
  );
}

export function DeckCard({ deck, index, onDelete }: DeckCardProps) {
  const router = useRouter();

  const slideCount = deck.slides.length;
  const previewWidths = getSlidePreviewWidths(slideCount);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
      whileHover={{ y: -2 }}
      className="group relative rounded-xl border border-white/[0.07] bg-[#111111] overflow-hidden cursor-pointer hover:border-white/[0.14] transition-colors duration-200"
      onClick={() => router.push(`/deck/${deck.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && router.push(`/deck/${deck.id}`)}
      aria-label={`Open deck: ${deck.title}`}
    >
      {/* Hover glow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl"
        style={{ boxShadow: 'inset 0 0 40px rgba(0,255,136,0.04)' }}
      />

      {/* Mini slide preview strip */}
      <div className="h-24 bg-[#0d0d0d] border-b border-white/[0.06] flex items-end gap-1 px-4 pb-3 overflow-hidden">
        <div className="absolute inset-0 h-24"
          style={{
            background: 'radial-gradient(ellipse at 80% 50%, rgba(0,255,136,0.05) 0%, transparent 70%)',
          }}
        />
        {previewWidths.map((w, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ delay: index * 0.07 + i * 0.04, duration: 0.3 }}
            className="origin-bottom rounded-t-sm bg-gradient-to-t from-[#00FF88]/40 to-[#00FF88]/10 shrink-0"
            style={{ width: `${100 / 9}%`, height: `${w}%` }}
          />
        ))}
        {/* Slide count badge */}
        <div className="absolute top-2.5 right-3 flex items-center gap-1 text-[10px] font-medium text-[#00FF88] bg-[#00FF88]/10 border border-[#00FF88]/20 px-2 py-0.5 rounded-full">
          <Layers className="w-3 h-3" />
          {slideCount} slides
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        {/* Title */}
        <h2 className="font-semibold text-white text-sm leading-tight mb-1.5 line-clamp-1 group-hover:text-[#00FF88]/90 transition-colors">
          {deck.title}
        </h2>

        {/* Source tool name */}
        <p className="text-xs text-gray-600 mb-3 truncate">
          {deck.sourceInput?.toolName}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {deck.sourceInput?.audience && (
            <Badge size="sm" variant="muted">
              {deck.sourceInput.audience}
            </Badge>
          )}
          {deck.sourceInput?.tone && (
            <Badge size="sm" variant="muted">
              {deck.sourceInput.tone}
            </Badge>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-[11px] text-gray-700">
            <Calendar className="w-3 h-3" />
            {formatDate(deck.createdAt)}
          </div>

          {/* Action buttons — shown on hover */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon-sm"
              variant="subtle"
              onClick={(e) => { e.stopPropagation(); router.push(`/deck/${deck.id}`); }}
              title="Edit deck"
              aria-label="Edit deck"
            >
              <Pencil className="w-3 h-3" />
            </Button>
            <Button
              size="icon-sm"
              variant="subtle"
              onClick={(e) => { e.stopPropagation(); /* export handler Phase 7 */ }}
              title="Export slides"
              aria-label="Export slides"
            >
              <Download className="w-3 h-3" />
            </Button>
            {onDelete && (
              <Button
                size="icon-sm"
                variant="danger"
                onClick={(e) => { e.stopPropagation(); onDelete(deck.id); }}
                title="Delete deck"
                aria-label="Delete deck"
              >
                <Trash2 className="w-3 h-3" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
