'use client';

// ============================================================
// components/layout/Sidebar.tsx
// Left navigation sidebar — icon + label style.
// Phase 3 will expand this with deck history list.
// ============================================================

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  PlusCircle,
  Layers,
  Settings,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { APP_NAME } from '@/lib/constants';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  exact?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard',   href: '/',       icon: LayoutDashboard, exact: true },
  { label: 'Create Deck', href: '/create', icon: PlusCircle },
  { label: 'My Decks',   href: '/decks',  icon: Layers },
];

const BOTTOM_ITEMS: NavItem[] = [
  { label: 'Settings', href: '/settings', icon: Settings },
];

function NavLink({ item }: { item: NavItem }) {
  const pathname = usePathname();
  const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
  const Icon = item.icon;

  return (
    <Link href={item.href}>
      <motion.div
        whileHover={{ x: 2 }}
        transition={{ duration: 0.15 }}
        className={cn(
          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all group',
          isActive
            ? 'bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/15'
            : 'text-gray-500 hover:text-white hover:bg-white/[0.05]',
        )}
      >
        <Icon
          className={cn(
            'w-4 h-4 shrink-0 transition-colors',
            isActive ? 'text-[#00FF88]' : 'text-gray-600 group-hover:text-gray-300',
          )}
        />
        <span className="truncate font-medium">{item.label}</span>
        {item.href === '/create' && (
          <span className="ml-auto text-[10px] font-semibold px-1.5 py-0.5 rounded-md bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/15">
            NEW
          </span>
        )}
      </motion.div>
    </Link>
  );
}

export function Sidebar() {
  return (
    <aside className="w-[220px] shrink-0 min-h-full border-r border-white/[0.06] bg-[#090909] flex flex-col py-4 px-3">
      {/* Logo mark */}
      <div className="flex items-center gap-2.5 px-2 pb-5 mb-2 border-b border-white/[0.06]">
        <div className="w-7 h-7 rounded-lg bg-[#00FF88]/10 border border-[#00FF88]/25 flex items-center justify-center">
          <Sparkles className="w-3.5 h-3.5 text-[#00FF88]" />
        </div>
        <span className="font-semibold text-white text-sm tracking-tight">
          {APP_NAME}
        </span>
      </div>

      {/* Primary nav */}
      <nav className="flex flex-col gap-0.5 flex-1">
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
      </nav>

      {/* Bottom nav */}
      <div className="flex flex-col gap-0.5 pt-3 border-t border-white/[0.06]">
        {BOTTOM_ITEMS.map((item) => (
          <NavLink key={item.href} item={item} />
        ))}
        <div className="px-3 pt-2">
          <p className="text-[10px] text-gray-700 font-mono">v0.1.0 · alpha</p>
        </div>
      </div>
    </aside>
  );
}
