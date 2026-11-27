import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/content';

export function FloatingWhatsApp() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp com João Pedro Dias"
      className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 h-[52px] px-4 sm:px-5 rounded-full bg-[#1E2A24] text-[#F7F5F0] border border-[#F7F5F0]/15 shadow-[0_8px_24px_rgba(30,42,36,0.18)] hover:bg-[#2A3A32] transition-all duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle
        className="w-5 h-5 text-[#D9A78B] shrink-0"
        aria-hidden="true"
      />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
