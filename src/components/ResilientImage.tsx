import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  animateReveal?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackLabel,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  animateReveal = true,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFECE4] text-[#5C645F] p-8 text-center ${className}`}
      >
        <div className="w-10 h-px bg-[#DF6D27] mb-4" aria-hidden="true" />
        <span className="font-serif italic text-xl text-[#1E2A24]">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFECE4] group/img ${className}`}>
      {animateReveal && !prefersReducedMotion ? (
        <motion.img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          initial={{ scale: 1.07, opacity: 0.85 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-[1.03] ${imgClassName}`}
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
