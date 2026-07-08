'use client';

// ============================================================
// components/layout/Header.tsx
// Global sticky top navigation bar.
// ============================================================

import Link from 'next/link';
import { Sparkles, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { APP_NAME } from '@/lib/constants';

export function Header() {
  return (
    <header className="h-14 border-b border-white/[0.06] bg-[#090909]/80 backdrop-blur-xl sticky top-0 z-50 flex items-center px-5 gap-4">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
        <div className="w-7 h-7 rounded-lg bg-[#00FF88]/10 border border-[#00FF88]/25 flex items-center justify-center group-hover:bg-[#00FF88]/20 transition-colors">
          <Sparkles className="w-3.5 h-3.5 text-[#00FF88]" />
        </div>
        <span className="font-semibold text-white text-sm tracking-tight">
          {APP_NAME}
        </span>
      </Link>

      {/* Divider */}
      <div className="w-px h-5 bg-white/[0.08] shrink-0" />

      {/* Nav Links */}
      <nav className="flex items-center gap-1 flex-1">
        <Link
          href="/"
          className="text-xs text-gray-500 hover:text-white transition-colors px-2.5 py-1.5 rounded-md hover:bg-white/[0.05]"
        >
          Dashboard
        </Link>
        <Link
          href="/create"
          className="text-xs text-gray-500 hover:text-white transition-colors px-2.5 py-1.5 rounded-md hover:bg-white/[0.05]"
        >
          Create
        </Link>
      </nav>

      {/* Right side actions */}
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <Link href="/create">
          <Button size="sm" variant="primary" className="gap-1.5">
            <Plus className="w-3.5 h-3.5" />
            New Deck
          </Button>
        </Link>
      </motion.div>
    </header>
  );
}
