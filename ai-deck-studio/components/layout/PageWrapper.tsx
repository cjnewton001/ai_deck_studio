// ============================================================
// components/layout/PageWrapper.tsx
// Wraps every page with consistent padding and max-width.
// ============================================================

import { cn } from '@/lib/utils';

interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
  /** Use 'full' for slide editors, 'contained' for forms */
  width?: 'contained' | 'full';
}

export function PageWrapper({
  children,
  className,
  width = 'contained',
}: PageWrapperProps) {
  return (
    <main
      className={cn(
        'min-h-screen bg-[#090909] text-white',
        width === 'contained' && 'max-w-5xl mx-auto px-6 py-8',
        width === 'full' && 'w-full px-4 py-6',
        className,
      )}
    >
      {children}
    </main>
  );
}
