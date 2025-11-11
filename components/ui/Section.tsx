import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  border?: boolean;
}

export function Section({ children, border = false, className, ...props }: SectionProps) {
  return (
    <section
      className={cn(
        'py-16 md:py-24',
        border && 'border-b border-dashed border-white/10',
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
