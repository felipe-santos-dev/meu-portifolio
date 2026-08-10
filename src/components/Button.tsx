import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'outline' | 'ghost';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-bg hover:bg-accent/85',
  outline: 'border border-line bg-transparent text-ink hover:border-accent hover:text-accent',
  ghost: 'text-muted hover:text-accent',
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm',
  sm: 'h-9 px-3 text-[0.8rem]',
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

export const Button = forwardRef<
  HTMLButtonElement,
  StyleProps & ButtonHTMLAttributes<HTMLButtonElement>
>(function Button({ variant = 'primary', size = 'md', className, children, ...props }, ref) {
  return (
    <button ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
});

export const LinkButton = forwardRef<
  HTMLAnchorElement,
  StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>
>(function LinkButton({ variant = 'primary', size = 'md', className, children, ...props }, ref) {
  return (
    <a ref={ref} className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </a>
  );
});
