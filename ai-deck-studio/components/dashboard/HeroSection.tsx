'use client';

// ============================================================
// components/dashboard/HeroSection.tsx
// Animated hero banner for the dashboard.
// ============================================================

import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowRight, Sparkles, Zap, Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const STATS = [
  { icon: Zap,       value: '12',          label: 'Slide Types' },
  { icon: Sparkles,  value: 'GPT-4o',      label: 'AI Engine' },
  { icon: Download,  value: '1080×1920',   label: 'Export Size' },
];

// Keep variants to animatable properties only — no transition inside variants
// (framer-motion v12 strict typing doesn't allow arbitrary strings in ease)
const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

// Shared transition applied per-element
const itemTransition = { duration: 0.5, ease: 'easeOut' as const };

export function HeroSection() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative rounded-2xl overflow-hidden border border-white/[0.07] bg-[#111111] p-8 md:p-10"
    >
      {/* Gradient orb — top right */}
      <div
        aria-hidden
        className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[96px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,255,136,0.12) 0%, transparent 70%)' }}
      />
      {/* Gradient orb — bottom left */}
      <div
        aria-hidden
        className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full blur-[80px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,255,136,0.06) 0%, transparent 70%)' }}
      />

      {/* Grid texture overlay */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10">
        {/* Pill tag */}
        <motion.div variants={itemVariants} transition={itemTransition} className="inline-flex items-center gap-2 mb-5">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00FF88] bg-[#00FF88]/10 border border-[#00FF88]/20 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF88] animate-pulse" />
            AI-Powered Slide Generation
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          transition={itemTransition}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1] tracking-tight mb-4 max-w-2xl"
        >
          Turn Any AI Tool Into a{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, #00FF88 0%, #00cc6e 50%, #80FFc0 100%)',
            }}
          >
            Viral Carousel
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          transition={itemTransition}
          className="text-gray-400 text-base md:text-lg max-w-lg mb-8 leading-relaxed"
        >
          Generate branded slide decks ready for TikTok &amp; Instagram. Enter a tool name,
          pick your style — done in seconds.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={itemVariants} transition={itemTransition} className="flex items-center gap-3 flex-wrap mb-10">
          <Link href="/create">
            <Button size="lg" variant="primary" className="group">
              Create Your First Deck
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
          <Button size="lg" variant="ghost">
            See Example
          </Button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={itemVariants}
          transition={itemTransition}
          className="flex flex-wrap items-center gap-6 pt-6 border-t border-white/[0.06]"
        >
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#00FF88]/[0.08] border border-[#00FF88]/15 flex items-center justify-center">
                <Icon className="w-3.5 h-3.5 text-[#00FF88]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">{value}</p>
                <p className="text-[11px] text-gray-600 leading-tight">{label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
