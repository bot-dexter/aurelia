import { type ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Reveal } from './RevealText';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left',
        className
      )}
    >
      <Reveal delay={0.02} y={14}>
        <div
          className={cn(
            'mb-4 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[#D4AF77]',
            align === 'center' && 'justify-center'
          )}
        >
          <span className="h-[1px] w-7 bg-[#D4AF77]/60" />
          <span>{eyebrow}</span>
          {align === 'center' && <span className="h-[1px] w-7 bg-[#D4AF77]/60" />}
        </div>
      </Reveal>

      <Reveal delay={0.1} y={24}>
        <h2 className="font-display text-4xl font-normal leading-[1.03] tracking-tight text-[#F5F1EA] sm:text-5xl lg:text-6xl">
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={0.18} y={20}>
          <p className="mt-5 text-base leading-relaxed text-[#B5ADA0] sm:text-lg">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
