import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { NAV_ITEMS, SITE_CONFIG, getWhatsAppUrl } from '../data/content';
import { Reveal } from './Reveal';

export function ClosingCtaAndFooter() {
  const ctaRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();
  const currentYear = new Date().getFullYear();

  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });

  const outerArcY = useTransform(scrollYProgress, [0, 1], [-24, 24]);
  const innerArcY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <>
      {/* Emotional Closing CTA Card with Scroll-Drifting Architectural Arcs */}
      <section
        ref={ctaRef}
        aria-labelledby="cta-final-heading"
        className="pb-20 sm:pb-28 pt-6"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal scale={0.97}>
            <div className="rounded-3xl bg-[#1E2A24] text-[#F7F5F0] px-7 py-14 sm:px-12 sm:py-20 lg:px-16 lg:py-24 relative overflow-hidden shadow-[0_22px_54px_rgba(30,42,36,0.16)]">
              {/* Subtle Architectural Hairline Arcs responding to scroll */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: outerArcY }}
                className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full border border-[#F7F5F0]/12"
              />
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: innerArcY }}
                className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full border border-[#D9A78B]/20"
              />

              <div className="relative max-w-3xl">
                <p className="text-sm font-medium tracking-[0.04em] text-[#D9A78B] mb-4">
                  Agenda aberta · Atendimento psicológico
                </p>

                <h2
                  id="cta-final-heading"
                  className="font-serif font-normal text-[#F7F5F0] text-[clamp(2.15rem,4.1vw,3.65rem)] leading-[1.08] tracking-[-0.01em]"
                >
                  Dar o primeiro passo não exige ter todas as{' '}
                  <em className="italic font-normal text-[#D9A78B]">respostas</em> —
                  apenas disposição para conversar.
                </h2>

                <p className="mt-6 text-base sm:text-[1.06rem] leading-[1.72] text-[#F7F5F0]/82 max-w-[54ch] tracking-[0.01em]">
                  Envie uma mensagem breve pelo WhatsApp para tirar suas dúvidas ou
                  conhecer os horários disponíveis em Recife e no formato online. Sem
                  pressão, no seu tempo.
                </p>

                <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-5">
                  <motion.a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                    transition={{ duration: 0.18 }}
                    className="group inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-full bg-[#F7F5F0] text-[#1E2A24] text-[15px] font-medium hover:bg-[#EFECE4] transition-colors duration-200 whitespace-nowrap"
                  >
                    <span>Conversar pelo WhatsApp</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#8A5A40] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>

                  <span className="text-sm text-[#F7F5F0]/75">
                    {SITE_CONFIG.phoneDisplay} · {SITE_CONFIG.crp}
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Structured Editorial Footer */}
      <footer className="border-t border-[#E6E2D8] bg-[#F7F5F0] pt-14 pb-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E6E2D8]">
            {/* Brand & Clinical Info */}
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-medium text-[#1E2A24]">
                {SITE_CONFIG.name}
              </p>
              <p className="mt-1.5 text-sm text-[#5C645F]">
                {SITE_CONFIG.role} · {SITE_CONFIG.crp} · UFPE
              </p>
              <p className="mt-4 text-sm text-[#5C645F] leading-relaxed max-w-[40ch]">
                {SITE_CONFIG.modality} em {SITE_CONFIG.city}. Escuta clínica ética,
                sigilosa e acolhedora.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-3">
              <p className="text-xs font-medium tracking-[0.04em] text-[#8A5A40] mb-4">
                Navegação
              </p>
              <ul className="space-y-1">
                <li>
                  <a
                    href="#para-quem"
                    className="inline-flex items-center min-h-[40px] text-sm text-[#5C645F] hover:text-[#1E2A24] transition-colors"
                  >
                    Para quem é
                  </a>
                </li>
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-flex items-center min-h-[40px] text-sm text-[#5C645F] hover:text-[#1E2A24] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* External Channels & Real Contact */}
            <div className="md:col-span-4">
              <p className="text-xs font-medium tracking-[0.04em] text-[#8A5A40] mb-4">
                Contato e canais
              </p>
              <ul className="space-y-1">
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#8A5A40] transition-colors"
                  >
                    <span>WhatsApp · {SITE_CONFIG.phoneDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8A5A40]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#8A5A40] transition-colors"
                  >
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#8A5A40] transition-colors"
                  >
                    <span>Instagram ({SITE_CONFIG.instagramHandle})</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8A5A40]" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-sm text-[#1E2A24] hover:text-[#8A5A40] transition-colors"
                  >
                    <span>Avaliações no Google (Recife)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#8A5A40]" aria-hidden="true" />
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
    </>
  );
}
