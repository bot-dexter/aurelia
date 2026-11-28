import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useCursor } from '../../hooks/useCursor';

export function CustomCursor() {
  const { cursorLabel } = useCursor();
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (!enabled) return;

    document.body.classList.add('custom-cursor-active');

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        opacity: visible ? 1 : 0,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1/2 -translate-y-1/2 mix-blend-normal"
    >
      <motion.div
        animate={{
          width: hasLabel ? 84 : 26,
          height: hasLabel ? 32 : 26,
          backgroundColor: hasLabel ? 'rgba(212, 175, 119, 0.94)' : 'rgba(212, 175, 119, 0)',
          borderColor: hasLabel ? 'rgba(212, 175, 119, 1)' : 'rgba(212, 175, 119, 0.65)',
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-sm"
      >
        {hasLabel ? (
          <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#08080A]">
            {cursorLabel}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF77]" />
        )}
      </motion.div>
    </motion.div>
  );
}
