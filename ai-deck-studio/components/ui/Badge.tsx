// ============================================================
// components/ui/Badge.tsx
// Small label chips used for slide types, audience, tone, etc.
// ============================================================

import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 font-medium rounded-full transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-white/[0.06] text-gray-400 border border-white/[0.08]',
        accent:  'bg-[#00FF88]/10 text-[#00FF88] border border-[#00FF88]/20',
        muted:   'bg-white/[0.04] text-gray-500 border border-white/[0.05]',
        outline: 'bg-transparent text-gray-400 border border-white/10',
      },
      size: {
        sm: 'text-[10px] px-2 py-0.5',
        md: 'text-xs px-2.5 py-1',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}
