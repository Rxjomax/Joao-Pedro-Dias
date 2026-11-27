import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG, getWhatsAppUrl } from '../data/content';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const whatsappUrl = getWhatsAppUrl();

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 border-b ${
        scrolled || mobileMenuOpen
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-[#E6E2D8]'
          : 'bg-[#F7F5F0]/85 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Brand */}
        <a
          href="#inicio"
          onClick={() => setMobileMenuOpen(false)}
          className="flex flex-col shrink-0 group py-1"
        >
          <span className="font-serif text-[1.4rem] sm:text-[1.55rem] font-medium tracking-[-0.015em] text-[#1E2A24] leading-none whitespace-nowrap">
            {SITE_CONFIG.name}
          </span>
          <span className="text-[11px] sm:text-xs text-[#5C645F] tracking-[0.02em] mt-1 leading-none whitespace-nowrap">
            {SITE_CONFIG.role} · {SITE_CONFIG.crp}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="editorial-underline text-[15px] text-[#1E2A24]/85 hover:text-[#1E2A24] transition-colors duration-200 py-2 whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 rounded-full bg-[#1E2A24] text-[#F7F5F0] text-sm font-medium hover:bg-[#2A3A32] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span>Agendar sessão</span>
            <ArrowUpRight className="w-4 h-4 hidden sm:block" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-[#E6E2D8] bg-[#FFFFFF]/80 text-[#1E2A24] hover:border-[#B07D62] transition-colors duration-200"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-[#F7F5F0] border-t border-[#E6E2D8] overflow-y-auto px-5 py-8 flex flex-col justify-between"
        >
          <nav aria-label="Menu móvel" className="flex flex-col divide-y divide-[#E6E2D8]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[56px] flex items-center justify-between font-serif text-3xl text-[#1E2A24] hover:text-[#8A5A40] transition-colors py-3"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-5 h-5 text-[#B07D62]" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="pt-8 mt-8 border-t border-[#E6E2D8] space-y-5">
            <p className="text-sm text-[#5C645F] leading-relaxed">
              {SITE_CONFIG.modality} · {SITE_CONFIG.city}
            </p>
            <div className="flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[52px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E2A24] text-[#F7F5F0] text-base font-medium hover:bg-[#2A3A32] transition-colors px-6"
              >
                <span>Conversar pelo WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#E6E2D8] bg-[#FFFFFF] text-[#1E2A24] text-sm font-medium hover:border-[#B07D62] transition-colors px-6"
              >
                <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="w-4 h-4 text-[#8A5A40]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
