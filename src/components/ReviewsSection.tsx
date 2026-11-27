import { ArrowUpRight, Star } from 'lucide-react';
import { REVIEW_ITEMS, SITE_CONFIG } from '../data/content';
import { Reveal } from './Reveal';

function MatteStars() {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label="Avaliação 5 de 5 estrelas"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-4 h-4 fill-[#B07D62] text-[#B07D62]"
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [featuredReview, ...secondaryReviews] = REVIEW_ITEMS;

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
              <p className="text-sm font-medium tracking-[0.03em] text-[#8A5A40] mb-3">
                Comentários públicos no Google
              </p>
              <h2
                id="avaliacoes-heading"
                className="font-serif font-normal text-[#1E2A24] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em]"
              >
                Avaliações de quem conhece o{' '}
                <em className="italic font-normal text-[#8A5A40]">trabalho</em>.
              </h2>
              <p className="mt-4 text-base text-[#5C645F] leading-[1.7] max-w-[54ch]">
                Trechos reais publicados na ficha de João Pedro Dias — Psicólogo Recife.
                Por respeito à privacidade, os nomes não são reproduzidos aqui; você pode
                ler todos os comentários diretamente no Google.
              </p>
            </div>

            <a
              href={SITE_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#FFFFFF] border border-[#E6E2D8] text-sm font-medium text-[#1E2A24] hover:border-[#B07D62] transition-colors duration-200 whitespace-nowrap self-start lg:self-end"
            >
              <span>Ver avaliações no Google</span>
              <ArrowUpRight className="w-4 h-4 text-[#8A5A40]" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Proof Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Featured Quote */}
          <Reveal className="lg:col-span-6">
            <figure className="h-full rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div>
                <MatteStars />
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
            </figure>
          </Reveal>

          {/* Two Stacked Secondary Quotes */}
          <div className="lg:col-span-6 flex flex-col gap-5 lg:gap-6">
            {secondaryReviews.map((review, idx) => (
              <Reveal key={review.id} delay={0.08 * (idx + 1)} className="flex-1">
                <figure className="h-full rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-7 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <MatteStars />
                    <blockquote className="mt-5 font-serif text-[1.35rem] sm:text-[1.5rem] leading-[1.35] text-[#1E2A24] max-w-[44ch]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="pt-4 border-t border-[#E6E2D8] flex items-center justify-between text-sm text-[#5C645F]">
                    <span className="font-medium text-[#1E2A24]">{review.label}</span>
                    <span>{review.context}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
