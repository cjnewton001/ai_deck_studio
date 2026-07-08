// ============================================================
// components/ui/Button.tsx
// Reusable button with CVA variants.
// Use this everywhere — never write ad-hoc button styles.
// ============================================================

import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import { forwardRef } from 'react';

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 font-medium',
    'transition-all duration-200 cursor-pointer select-none',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF88] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909]',
    'disabled:opacity-40 disabled:pointer-events-none',
    'active:scale-[0.97]',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-[#00FF88] text-[#090909] font-semibold',
          'hover:bg-[#00e67a] shadow-[0_0_20px_rgba(0,255,136,0.25)]',
          'hover:shadow-[0_0_28px_rgba(0,255,136,0.4)]',
        ],
        ghost: [
          'bg-transparent border border-white/10 text-white',
          'hover:bg-white/[0.06] hover:border-white/20',
        ],
        subtle: [
          'bg-white/[0.05] text-white border border-white/[0.08]',
          'hover:bg-white/[0.09] hover:border-white/15',
        ],
        danger: [
          'bg-[#FF4444]/10 text-[#FF4444] border border-[#FF4444]/20',
          'hover:bg-[#FF4444]/20',
        ],
        link: [
          'text-[#00FF88] underline-offset-4 hover:underline p-0 h-auto',
        ],
      },
      size: {
        xs: 'h-7 px-2.5 text-xs rounded-md',
        sm: 'h-8 px-3 text-sm rounded-lg',
        md: 'h-9 px-4 text-sm rounded-lg',
        lg: 'h-11 px-6 text-base rounded-xl',
        icon: 'h-9 w-9 rounded-lg',
        'icon-sm': 'h-7 w-7 rounded-md',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = 'Button';

export { Button, buttonVariants };
