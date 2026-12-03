import { motion, useReducedMotion } from 'motion/react';

interface AnimatedDividerProps {
  className?: string;
}

export function AnimatedDivider({ className = '' }: AnimatedDividerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div aria-hidden="true" className={`relative h-px w-full bg-[#DF6D27]/25 ${className}`}>
        <span className="absolute left-0 top-0 h-[2px] w-12 -translate-y-[0.5px] bg-[#DF6D27]" />
      </div>
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className={`relative h-px w-full bg-[#DF6D27]/25 origin-left ${className}`}
    >
      <span className="absolute left-0 top-0 h-[2px] w-12 -translate-y-[0.5px] bg-[#DF6D27]" />
    </motion.div>
  );
}
