import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { getWhatsAppUrl } from '../data/content';

export function FloatingWhatsApp() {
  const whatsappUrl = getWhatsAppUrl();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp com João Pedro Dias"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 h-[52px] px-4 sm:px-5 rounded-full bg-[#B84A14] text-[#FFFFFF] border border-[#F08C3A]/45 shadow-[0_10px_28px_rgba(184,74,20,0.3)] hover:bg-[#9F3D0D] transition-colors duration-200"
    >
      <MessageCircle
        className="w-5 h-5 text-[#FDE6D4] shrink-0 transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </motion.a>
  );
}
