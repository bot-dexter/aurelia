import { motion, useMotionValue, useSpring } from 'framer-motion';
import { type ReactNode, useRef } from 'react';
import { cn } from '../../utils/cn';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'gold' | 'outline' | 'ghost';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  variant = 'gold',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 280, damping: 20, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * 0.22);
    y.set(relY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles = cn(
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-xs font-semibold tracking-[0.22em] uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF77]',
    variant === 'gold' &&
      'bg-[#D4AF77] text-[#08080A] shadow-[0_0_30px_rgba(212,175,119,0.22)] hover:bg-[#EBD1A7] hover:shadow-[0_0_40px_rgba(212,175,119,0.42)]',
    variant === 'outline' &&
      'border border-[#D4AF77]/50 bg-[#08080A]/45 text-[#F5F1EA] backdrop-blur-md hover:border-[#D4AF77] hover:bg-[#D4AF77]/12',
    variant === 'ghost' &&
      'border border-white/15 bg-white/5 text-[#F5F1EA] backdrop-blur-md hover:border-[#D4AF77]/55 hover:text-[#D4AF77]',
    className
  );

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          onClick={onClick}
          className={baseStyles}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {content}
        </button>
      )}
    </motion.div>
  );
}
