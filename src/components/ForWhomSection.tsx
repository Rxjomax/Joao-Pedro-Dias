import { motion, useReducedMotion } from 'motion/react';
import { DEMAND_ITEMS, SITE_CONFIG } from '../data/content';
import { AnimatedDivider } from './AnimatedDivider';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

export function ForWhomSection() {
  const [first, second, third, fourth] = DEMAND_ITEMS;
  const prefersReducedMotion = useReducedMotion();

  const cardInteraction = prefersReducedMotion
    ? {}
    : {
        whileHover: { y: -4 },
        whileTap: { scale: 0.99 },
        transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="para-quem"
      aria-labelledby="para-quem-heading"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedDivider className="mb-20 sm:mb-28 -mt-20 sm:-mt-28" />

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium tracking-[0.03em] text-[#B54812] mb-3">
                Para quem é este espaço
              </p>
              <h2
                id="para-quem-heading"
                className="font-serif font-normal text-[#1E2A24] text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.16] tracking-[-0.014em]"
              >
                Para quem deseja fazer das travessias da vida mais cheias de{' '}
                <em className="italic font-normal text-[#C85A17]">sentido</em>, para quem
                procura os sentidos das travessias da vida e para quem as travessias têm
                sido árduas demais.
              </h2>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <p className="text-base leading-[1.7] text-[#5C645F] max-w-[42ch]">
                Cada pessoa chega com uma história singular. Abaixo estão algumas das
                vivências que costumam abrir o caminho para o trabalho clínico.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Card 01 */}
          <Reveal className="lg:col-span-7">
            <motion.article
              {...cardInteraction}
              className="h-full rounded-3xl bg-[#FFFFFF] border border-[#DF6D27]/30 overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-colors duration-300 hover:border-[#DF6D27]/80 hover:shadow-[0_14px_36px_rgba(30,42,36,0.06)]"
            >
              <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-serif text-2xl text-[#C85A17] tabular-nums">
                    {first.number}
                  </span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#DF6D27]/60" />
                </div>
                <h3 className="font-serif text-[1.75rem] sm:text-[1.95rem] font-normal text-[#1E2A24] leading-[1.15]">
                  {first.title}
                </h3>
                <p className="mt-4 text-base text-[#5C645F] leading-[1.7] max-w-[44ch]">
                  {first.description}
                </p>
              </div>

              <div className="md:col-span-5 min-h-[240px] md:min-h-full">
                <ResilientImage
                  src={SITE_CONFIG.images.archedWindow}
                  alt="Silhueta contemplando o entardecer dourado e um pássaro em voo através de janela em arco"
                  fallbackLabel="Pausa e perspectiva"
                  className="w-full h-full aspect-[4/3] md:aspect-auto"
                  imgClassName="object-center"
                />
              </div>
            </motion.article>
          </Reveal>

          {/* Card 02 — Warm Apricot-Sand Surface */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <motion.article
              {...cardInteraction}
              className="h-full rounded-3xl bg-[#F6E8DC] border border-[#DF6D27]/35 p-7 sm:p-9 flex flex-col justify-center transition-colors duration-300 hover:bg-[#F2DFCF] hover:border-[#DF6D27]/70 hover:shadow-[0_14px_36px_rgba(30,42,36,0.05)]"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-serif text-2xl text-[#B54812] tabular-nums">
                  {second.number}
                </span>
                <span aria-hidden="true" className="h-px w-8 bg-[#DF6D27]/70" />
              </div>
              <h3 className="font-serif text-[1.75rem] sm:text-[1.95rem] font-normal text-[#1E2A24] leading-[1.15]">
                {second.title}
              </h3>
              <p className="mt-4 text-base text-[#5C645F] leading-[1.7] max-w-[44ch]">
                {second.description}
              </p>
            </motion.article>
          </Reveal>

          {/* Card 03 with Handwritten Poetry Note */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <motion.article
              {...cardInteraction}
              className="h-full rounded-3xl bg-[#FFFFFF] border border-[#DF6D27]/30 p-7 sm:p-9 flex flex-col justify-between gap-5 transition-colors duration-300 hover:border-[#DF6D27]/80 hover:shadow-[0_14px_36px_rgba(30,42,36,0.06)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-2xl text-[#C85A17] tabular-nums">
                    {third.number}
                  </span>
                  <span aria-hidden="true" className="h-px w-7 bg-[#DF6D27]/60" />
                </div>
                <ResilientImage
                  src={SITE_CONFIG.images.poetryRain}
                  alt="Anotação manuscrita em papel artesanal: Chuva, ecoava, me faz harmonia"
                  fallbackLabel="Escrita e escuta"
                  className="w-40 sm:w-48 lg:w-52 aspect-[4/5] rounded-2xl border border-[#DF6D27]/35 shrink-0"
                  imgClassName="object-center"
                />
              </div>
              <div>
                <h3 className="font-serif text-[1.75rem] sm:text-[1.95rem] font-normal text-[#1E2A24] leading-[1.15]">
                  {third.title}
                </h3>
                <p className="mt-3.5 text-base text-[#5C645F] leading-[1.7] max-w-[44ch]">
                  {third.description}
                </p>
              </div>
            </motion.article>
          </Reveal>

          {/* Card 04 */}
          <Reveal delay={0.16} className="lg:col-span-7">
            <motion.article
              {...cardInteraction}
              className="h-full rounded-3xl bg-[#1E2A24] text-[#F7F5F0] border border-[#F08C3A]/35 overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-all duration-300 hover:border-[#F08C3A]/65 hover:shadow-[0_18px_44px_rgba(30,42,36,0.18)]"
            >
              <div className="md:col-span-8 p-7 sm:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-serif text-2xl text-[#F08C3A] tabular-nums">
                    {fourth.number}
                  </span>
                  <span aria-hidden="true" className="h-px w-8 bg-[#F08C3A]/65" />
                </div>
                <h3 className="font-serif text-[1.85rem] sm:text-[2.15rem] font-normal text-[#F7F5F0] leading-[1.14] tracking-[0.005em]">
                  {fourth.title}
                </h3>
                <p className="mt-4 text-base text-[#F7F5F0]/82 leading-[1.72] tracking-[0.01em] max-w-[48ch]">
                  {fourth.description}
                </p>
              </div>

              <div className="md:col-span-4 p-5 md:p-6 md:pl-0 flex items-center">
                <ResilientImage
                  src={SITE_CONFIG.images.watercolorSea}
                  alt="Ilustração em aquarela sobre caderno manuscrito retratando um salto em direção ao mar"
                  fallbackLabel="Novos ciclos"
                  className="w-full aspect-[4/3] md:aspect-[3/4] rounded-2xl border border-[#F08C3A]/35"
                  imgClassName="object-center"
                />
              </div>
            </motion.article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
