import type { ReactNode } from 'react';
import { useRevealOnScroll } from '@/hooks/useRevealOnScroll';
import { cn } from '@/lib/cn';

interface SectionProps {
  id: string;
  labelledBy?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ id, labelledBy, children, className }: SectionProps) {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id={id}
      ref={ref}
      aria-labelledby={labelledBy}
      className={cn(
        'container-page scroll-mt-24 border-t border-line/70 py-20 transition-all duration-700 sm:py-24',
        visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0',
        className,
      )}
    >
      {children}
    </section>
  );
}
