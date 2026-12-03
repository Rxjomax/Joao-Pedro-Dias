import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { NAV_ITEMS, SITE_CONFIG, getWhatsAppUrl } from '../data/content';
import { Reveal } from './Reveal';

export function SchedulingCtaSection() {
  const ctaRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });

  const outerArcY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const innerArcY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <section
      ref={ctaRef}
      aria-labelledby="cta-final-heading"
      className="py-14 sm:py-20 border-t border-[#E6E2D8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal scale={0.98}>
          <div className="rounded-3xl bg-[#1E2A24] text-[#F7F5F0] px-6 py-9 sm:px-10 sm:py-11 lg:px-12 lg:py-12 relative overflow-hidden shadow-[0_18px_44px_rgba(30,42,36,0.14)]">
            {/* Subtle Architectural Hairline Arcs responding to scroll */}
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { y: outerArcY }}
              className="pointer-events-none absolute -right-20 -top-24 w-64 h-64 rounded-full border border-[#F7F5F0]/12"
            />
            <motion.div
              aria-hidden="true"
              style={prefersReducedMotion ? undefined : { y: innerArcY }}
              className="pointer-events-none absolute -right-10 -top-12 w-44 h-44 rounded-full border border-[#F08C3A]/35"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 lg:gap-10">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-[#F08C3A] mb-2.5">
                  Agende sua sessão!
                </p>

                <h2
                  id="cta-final-heading"
                  className="font-serif font-normal text-[#F7F5F0] text-[clamp(1.7rem,2.7vw,2.45rem)] leading-[1.12] tracking-[-0.01em]"
                >
                  Dar o primeiro passo não exige ter todas as{' '}
                  <em className="italic font-normal text-[#F08C3A]">respostas</em> —
                  apenas disposição para começar.
                </h2>

                <p className="mt-3 text-sm sm:text-[15px] leading-[1.65] text-[#F7F5F0]/80 max-w-[54ch] tracking-[0.01em]">
                  Envie uma mensagem breve pelo WhatsApp para tirar suas dúvidas ou
                  conhecer os horários disponíveis em Recife ou no formato online.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3.5 shrink-0">
                <motion.a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.18 }}
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 rounded-full bg-[#F08C3A] text-[#1E2A24] text-[15px] font-semibold hover:bg-[#F5A35C] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>Conversar pelo WhatsApp</span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#1E2A24] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </motion.a>

                <span className="text-sm text-[#F7F5F0]/75 lg:pr-1">
                  {SITE_CONFIG.phoneDisplay}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const whatsappUrl = getWhatsAppUrl();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DF6D27]/35 bg-[#FAF0E6]/50 pt-14 pb-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#DF6D27]/25">
          {/* Brand & Clinical Info */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-medium text-[#1E2A24]">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-1.5 text-sm text-[#5C645F]">
              {SITE_CONFIG.role}{' '}
              <span aria-hidden="true" className="text-[#DF6D27]">
                ·
              </span>{' '}
              {SITE_CONFIG.crp}{' '}
              <span aria-hidden="true" className="text-[#DF6D27]">
                ·
              </span>{' '}
              UFPE
            </p>
            <p className="mt-4 text-sm text-[#5C645F] leading-relaxed max-w-[40ch]">
              {SITE_CONFIG.modality} em {SITE_CONFIG.city}. Escuta clínica ética,
              sigilosa e acolhedora.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-[0.04em] text-[#B54812] mb-4">
              Navegação
            </p>
            <ul className="space-y-1">
              <li>
                <a
                  href="#para-quem"
                  className="inline-flex items-center min-h-[40px] text-sm text-[#5C645F] hover:text-[#B54812] transition-colors"
                >
                  Para quem é
                </a>
              </li>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex items-center min-h-[40px] text-sm text-[#5C645F] hover:text-[#B54812] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* External Channels & Real Contact */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-[0.04em] text-[#B54812] mb-4">
              Contato e canais
            </p>
            <ul className="space-y-1">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#B54812] transition-colors"
                >
                  <span>WhatsApp · {SITE_CONFIG.phoneDisplay}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C85A17]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#B54812] transition-colors"
                >
                  <span>{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#B54812] transition-colors"
                >
                  <span>Instagram ({SITE_CONFIG.instagramHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C85A17]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#B54812] transition-colors"
                >
                  <span>LinkedIn ({SITE_CONFIG.linkedinHandle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C85A17]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#B54812] transition-colors"
                >
                  <span>Avaliações no Google (Recife)</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C85A17]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Ethical & Legal Notice */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#5C645F] leading-relaxed">
          <p className="max-w-[68ch]">
            Atenção: este site não oferece atendimento de urgência ou emergência. Em
            casos de crise aguda, ligue gratuitamente para o CVV (188) ou procure o
            serviço de pronto atendimento mais próximo.
          </p>
          <p className="whitespace-nowrap shrink-0">
            © {currentYear} {SITE_CONFIG.name} · {SITE_CONFIG.crp}
          </p>
        </div>
      </div>
    </footer>
  );
}
