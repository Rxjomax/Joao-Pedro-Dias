import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { NAV_ITEMS, SITE_CONFIG, getWhatsAppUrl } from '../data/content';
import { ScrollProgressBar } from './ScrollProgressBar';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled || mobileMenuOpen
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-[#E6E2D8] shadow-[0_4px_20px_rgba(30,42,36,0.04)]'
          : 'bg-[#F7F5F0]/85 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Brand */}
        <a
          href="#inicio"
          onClick={() => {
            setMobileMenuOpen(false);
            setActiveSection('');
          }}
          className="flex flex-col shrink-0 group py-1"
        >
          <span className="font-serif text-[1.4rem] sm:text-[1.55rem] font-medium tracking-[-0.015em] text-[#1E2A24] leading-none whitespace-nowrap transition-colors duration-200 group-hover:text-[#B54812]">
            {SITE_CONFIG.name}
          </span>
          <span className="text-[11px] sm:text-xs text-[#5C645F] tracking-[0.02em] mt-1 leading-none whitespace-nowrap">
            {SITE_CONFIG.role}{' '}
            <span aria-hidden="true" className="text-[#DF6D27]">
              ·
            </span>{' '}
            {SITE_CONFIG.crp}
          </span>
        </a>

        {/* Desktop Navigation with Active Section Indicator */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-[15px] transition-colors duration-200 py-2 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#B54812] font-medium'
                    : 'text-[#1E2A24]/80 hover:text-[#B54812]'
                }`}
              >
                {item.label}
                {isActive && !prefersReducedMotion && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0.5 h-[2px] bg-[#DF6D27] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 sm:px-5 rounded-full bg-[#B84A14] text-[#FFFFFF] text-sm font-medium hover:bg-[#9F3D0D] shadow-[0_6px_18px_rgba(184,74,20,0.22)] transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            <span>Agendar sessão</span>
            <ArrowUpRight className="w-4 h-4 hidden sm:block text-[#FDE6D4]" aria-hidden="true" />
          </motion.a>

          <motion.button
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full border border-[#DF6D27]/40 bg-[#FFFFFF]/90 text-[#1E2A24] hover:border-[#DF6D27] transition-colors duration-200"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Reading Progress Hairline */}
      <ScrollProgressBar />

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed inset-x-0 top-[74px] bottom-0 bg-[#F7F5F0] border-t border-[#DF6D27]/25 overflow-y-auto px-5 py-8 flex flex-col justify-between"
          >
            <nav aria-label="Menu móvel" className="flex flex-col divide-y divide-[#DF6D27]/20">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: 0.05 + idx * 0.055,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[60px] flex items-center justify-between font-serif text-3xl text-[#1E2A24] hover:text-[#B54812] transition-colors py-3"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#DF6D27]" aria-hidden="true" />
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pt-8 mt-8 border-t border-[#DF6D27]/25 space-y-5"
            >
              <p className="text-sm text-[#5C645F] leading-relaxed">
                {SITE_CONFIG.modality} · {SITE_CONFIG.city}
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[52px] w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#B84A14] text-[#FFFFFF] text-base font-medium hover:bg-[#9F3D0D] transition-colors px-6"
                >
                  <span>Conversar pelo WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 text-[#FDE6D4]" aria-hidden="true" />
                </a>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#DF6D27]/45 bg-[#FFFFFF] text-[#1E2A24] text-sm font-medium hover:border-[#DF6D27] transition-colors px-6"
                >
                  <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B54812]" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
