import { motion, useReducedMotion } from 'motion/react';

interface AnimatedDividerProps {
  className?: string;
}

export function AnimatedDivider({ className = '' }: AnimatedDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div aria-hidden="true" className={`h-px w-full bg-[#E6E2D8] ${className}`} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`h-px w-full bg-[#E6E2D8] origin-left ${className}`}
    />
  );
}
