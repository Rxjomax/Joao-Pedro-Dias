import { ArrowUpRight, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { REVIEW_ITEMS, SITE_CONFIG } from '../data/content';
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
            className="w-4 h-4 fill-[#DF6D27] text-[#DF6D27]"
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
              delay: baseDelay + i * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Star
              className="w-4 h-4 fill-[#DF6D27] text-[#DF6D27]"
              aria-hidden="true"
            />
          </motion.span>
        )
      )}
    </div>
  );
}

export function ReviewsSection() {
  const [featuredReview, ...secondaryReviews] = REVIEW_ITEMS;
  const prefersReducedMotion = useReducedMotion();

  const cardMotion = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -4 },
        whileTap: { scale: 0.99 },
        transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="avaliacoes"
      aria-labelledby="avaliacoes-heading"
      className="py-20 sm:py-28 bg-[#EFECE4]/65 border-t border-[#E6E2D8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-[0.03em] text-[#B54812] mb-3">
                Comentários públicos no Google
              </p>
              <h2
                id="avaliacoes-heading"
                className="font-serif font-normal text-[#1E2A24] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em]"
              >
                Avaliações de quem conhece o{' '}
                <em className="italic font-normal text-[#C85A17]">trabalho</em>.
              </h2>
              <p className="mt-4 text-base text-[#5C645F] leading-[1.7] max-w-[54ch]">
                Trechos reais publicados na ficha de João Pedro Dias — Psicólogo Recife.
                Por respeito à privacidade, os nomes não são reproduzidos aqui; você pode
                ler todos os comentários diretamente no Google.
              </p>
            </div>

            <motion.a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="group inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#FFFFFF] border border-[#E6E2D8] text-sm font-medium text-[#1E2A24] hover:border-[#DF6D27] hover:shadow-[0_8px_22px_rgba(30,42,36,0.06)] transition-all duration-200 whitespace-nowrap self-start lg:self-end"
            >
              <span>Ver avaliações no Google</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#C85A17] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Proof Layout with Sequential Star Blooms */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Featured Quote */}
          <Reveal className="lg:col-span-6">
            <motion.figure
              {...cardMotion}
              className="h-full rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] hover:border-[#DF6D27]/75 hover:shadow-[0_14px_36px_rgba(30,42,36,0.06)] p-7 sm:p-10 flex flex-col justify-between gap-8 transition-colors duration-300"
            >
              <div>
                <MatteStars baseDelay={0.08} />
                <blockquote className="mt-7 font-serif text-[1.65rem] sm:text-[2.05rem] leading-[1.3] text-[#1E2A24] font-normal">
                  “{featuredReview.quote}”
                </blockquote>
              </div>

              <figcaption className="pt-5 border-t border-[#E6E2D8] flex items-center justify-between text-sm text-[#5C645F]">
                <span className="font-medium text-[#1E2A24]">
                  {featuredReview.label}
                </span>
                <span>{featuredReview.context}</span>
              </figcaption>
            </motion.figure>
          </Reveal>

          {/* Two Stacked Secondary Quotes */}
          <div className="lg:col-span-6 flex flex-col gap-5 lg:gap-6">
            {secondaryReviews.map((review, idx) => (
              <Reveal key={review.id} delay={0.1 * (idx + 1)} className="flex-1">
                <motion.figure
                  {...cardMotion}
                  className="h-full rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] hover:border-[#DF6D27]/75 hover:shadow-[0_14px_36px_rgba(30,42,36,0.06)] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300"
                >
                  <div>
                    <MatteStars baseDelay={0.14 + idx * 0.1} />
                    <blockquote className="mt-5 font-serif text-[1.35rem] sm:text-[1.5rem] leading-[1.35] text-[#1E2A24] max-w-[44ch]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-[#E6E2D8] flex items-center justify-between text-sm text-[#5C645F]">
                    <span className="font-medium text-[#1E2A24]">{review.label}</span>
                    <span>{review.context}</span>
                  </figcaption>
                </motion.figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
