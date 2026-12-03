import { useRef } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { REVIEW_ITEMS, SITE_CONFIG, getWhatsAppUrl } from '../data/content';
import { OfficeLocationMap } from './OfficeLocationMap';
import { Reveal } from './Reveal';

function MatteStars({ baseDelay = 0 }: { baseDelay?: number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label="Avaliação 5 de 5 estrelas"
    >
      {Array.from({ length: 5 }).map((_, i) =>
        prefersReducedMotion ? (
          <Star
            key={i}
            className="w-3.5 h-3.5 fill-[#DF6D27] text-[#DF6D27]"
            aria-hidden="true"
          />
        ) : (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.55 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.4,
              delay: baseDelay + i * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Star
              className="w-3.5 h-3.5 fill-[#DF6D27] text-[#DF6D27]"
              aria-hidden="true"
            />
          </motion.span>
        )
      )}
    </div>
  );
}

export function UnifiedActionProofMapSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const outerArcY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const innerArcY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <section
      ref={sectionRef}
      id="avaliacoes"
      aria-labelledby="cta-final-heading"
      className="py-16 sm:py-24 bg-[#EFECE4]/65 border-t border-[#DF6D27]/25"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal scale={0.985}>
          {/* Unified 3-in-1 Editorial Architecture */}
          <div className="rounded-[2rem] overflow-hidden border border-[#DF6D27]/35 bg-[#FFFFFF] shadow-[0_20px_54px_rgba(30,42,36,0.08)]">
            {/* 1. TOP MODULE: Compact Scheduling Bar */}
            <div className="bg-[#1E2A24] text-[#F7F5F0] px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-11 relative overflow-hidden">
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: outerArcY }}
                className="pointer-events-none absolute -right-20 -top-24 w-64 h-64 rounded-full border border-[#F08C3A]/20"
              />
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: innerArcY }}
                className="pointer-events-none absolute -right-10 -top-12 w-44 h-44 rounded-full border border-[#F08C3A]/45"
              />

              <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 lg:gap-10">
                <div className="max-w-2xl">
                  <p className="text-base sm:text-lg font-medium tracking-[0.025em] text-[#F08C3A] mb-2.5">
                    Agende sua sessão!
                  </p>

                  <h2
                    id="cta-final-heading"
                    className="font-serif font-normal text-[#F7F5F0] text-[clamp(1.7rem,2.75vw,2.5rem)] leading-[1.12] tracking-[-0.01em]"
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
                    className="group inline-flex items-center justify-center gap-3 min-h-[58px] sm:min-h-[60px] px-8 sm:px-9 rounded-full bg-[#F08C3A] text-[#1E2A24] text-base sm:text-[17px] font-semibold hover:bg-[#F5A35C] transition-colors duration-200 whitespace-nowrap shadow-[0_10px_28px_rgba(0,0,0,0.22)]"
                  >
                    <span>Conversar pelo WhatsApp</span>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#1E2A24] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </motion.a>

                  <span className="text-sm sm:text-[15px] font-medium text-[#F08C3A] lg:pr-1">
                    {SITE_CONFIG.phoneDisplay}
                  </span>
                </div>
              </div>
            </div>

            {/* 2 & 3. BOTTOM SPLIT: Reviews (Left) + Google Maps & Address (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DF6D27]/25">
              {/* 2. BOTTOM-LEFT MODULE: Google Reviews */}
              <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 flex flex-col justify-between gap-6 bg-[#FFFFFF]">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium tracking-[0.04em] text-[#B54812] mb-1.5">
                      Comentários públicos no Google
                    </p>
                    <h3 className="font-serif text-[1.75rem] sm:text-[2rem] font-normal text-[#1E2A24] leading-[1.12]">
                      Avaliações de quem conhece o{' '}
                      <em className="italic font-normal text-[#C85A17]">trabalho</em>
                    </h3>
                  </div>

                  <a
                    href={SITE_CONFIG.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#1E2A24] hover:text-[#B54812] transition-colors whitespace-nowrap"
                  >
                    <span className="editorial-underline">Ver no Google</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C85A17]" aria-hidden="true" />
                  </a>
                </div>

                <div className="divide-y divide-[#DF6D27]/20 border-t border-[#DF6D27]/25">
                  {REVIEW_ITEMS.map((review, idx) => (
                    <figure key={review.id} className="py-5 first:pt-5 last:pb-1">
                      <div className="flex items-center justify-between gap-3 mb-2.5">
                        <MatteStars baseDelay={0.08 + idx * 0.08} />
                        <span className="text-xs text-[#5C645F]">
                          {review.context}
                        </span>
                      </div>
                      <blockquote
                        className={`font-serif font-normal text-[#1E2A24] leading-[1.35] ${
                          review.featured
                            ? 'text-[1.45rem] sm:text-[1.6rem]'
                            : 'text-[1.25rem] sm:text-[1.35rem]'
                        }`}
                      >
                        <span className="text-[#DF6D27]">“</span>
                        {review.quote}
                        <span className="text-[#DF6D27]">”</span>
                      </blockquote>
                    </figure>
                  ))}
                </div>

                <p className="pt-4 border-t border-[#DF6D27]/20 text-xs text-[#5C645F] leading-relaxed">
                  Trechos reais publicados na ficha de João Pedro Dias — Psicólogo Recife.
                  Por respeito à privacidade, os nomes não são exibidos aqui.
                </p>
              </div>

              {/* 3. BOTTOM-RIGHT MODULE: Interactive Google Maps & Office Address */}
              <div className="lg:col-span-6 p-6 sm:p-9 lg:p-10 bg-[#FAF0E6]/65 flex flex-col">
                <OfficeLocationMap />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
