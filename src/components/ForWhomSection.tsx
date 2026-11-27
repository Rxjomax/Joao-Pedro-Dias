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
            <div className="lg:col-span-7">
              <p className="text-sm font-medium tracking-[0.03em] text-[#8A5A40] mb-3">
                Para quem é este espaço
              </p>
              <h2
                id="para-quem-heading"
                className="font-serif font-normal text-[#1E2A24] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em]"
              >
                Às vezes a vida pesa — e ter espaço para{' '}
                <em className="italic font-normal text-[#8A5A40]">elaborar</em>{' '}
                muda o modo de atravessá-la.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-base leading-[1.7] text-[#5C645F] max-w-[46ch]">
                Cada pessoa chega com uma história singular. Abaixo estão algumas das
                vivências que costumam abrir o caminho para o trabalho clínico.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Editorial Bento Grid with Tactile Hover & Tap Motion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Card 01 */}
          <Reveal className="lg:col-span-7">
            <motion.article
              {...cardInteraction}
              className="h-full rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-colors duration-300 hover:border-[#B07D62]/70 hover:shadow-[0_14px_36px_rgba(30,42,36,0.06)]"
            >
              <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-serif text-2xl text-[#8A5A40] block mb-4 tabular-nums">
                    {first.number}
                  </span>
                  <h3 className="font-serif text-[1.75rem] sm:text-[1.95rem] font-normal text-[#1E2A24] leading-[1.15]">
                    {first.title}
                  </h3>
                  <p className="mt-4 text-base text-[#5C645F] leading-[1.68] max-w-[44ch]">
                    {first.description}
                  </p>
                </div>
                <p className="pt-5 border-t border-[#E6E2D8] text-sm text-[#1E2A24]/85">
                  {first.note}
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

          {/* Card 02 */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <motion.article
              {...cardInteraction}
              className="h-full rounded-3xl bg-[#EFECE4] p-7 sm:p-9 flex flex-col justify-between gap-6 transition-colors duration-300 hover:bg-[#EAE5DA] hover:shadow-[0_14px_36px_rgba(30,42,36,0.05)]"
            >
              <div>
                <span className="font-serif text-2xl text-[#8A5A40] block mb-4 tabular-nums">
                  {second.number}
                </span>
                <h3 className="font-serif text-[1.75rem] sm:text-[1.95rem] font-normal text-[#1E2A24] leading-[1.15]">
                  {second.title}
                </h3>
                <p className="mt-4 text-base text-[#5C645F] leading-[1.68] max-w-[44ch]">
                  {second.description}
                </p>
              </div>
              <p className="pt-5 border-t border-[#DED8CC] text-sm text-[#1E2A24]/85">
                {second.note}
              </p>
            </motion.article>
          </Reveal>

          {/* Card 03 */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <motion.article
              {...cardInteraction}
              className="h-full rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-7 sm:p-9 flex flex-col justify-between gap-6 transition-colors duration-300 hover:border-[#B07D62]/70 hover:shadow-[0_14px_36px_rgba(30,42,36,0.06)]"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <span className="font-serif text-2xl text-[#8A5A40] tabular-nums">
                    {third.number}
                  </span>
                  <ResilientImage
                    src={SITE_CONFIG.images.darNomeGraphic}
                    alt="Arte autoral de @jpdiaspsi com a frase: dar nome para prevenir, dar nome para remediar"
                    fallbackLabel="Dar nome"
                    className="w-24 sm:w-28 aspect-[4/5] rounded-2xl border border-[#E6E2D8] shrink-0"
                    imgClassName="object-cover"
                  />
                </div>
                <h3 className="font-serif text-[1.75rem] sm:text-[1.95rem] font-normal text-[#1E2A24] leading-[1.15]">
                  {third.title}
                </h3>
                <p className="mt-3.5 text-base text-[#5C645F] leading-[1.68] max-w-[44ch]">
                  {third.description}
                </p>
              </div>
              <p className="pt-5 border-t border-[#E6E2D8] text-sm text-[#1E2A24]/85">
                {third.note}
              </p>
            </motion.article>
          </Reveal>

          {/* Card 04 */}
          <Reveal delay={0.16} className="lg:col-span-7">
            <motion.article
              {...cardInteraction}
              className="h-full rounded-3xl bg-[#1E2A24] text-[#F7F5F0] overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-shadow duration-300 hover:shadow-[0_18px_44px_rgba(30,42,36,0.18)]"
            >
              <div className="md:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <span className="font-serif text-2xl text-[#D9A78B] block mb-4 tabular-nums">
                    {fourth.number}
                  </span>
                  <h3 className="font-serif text-[1.85rem] sm:text-[2.15rem] font-normal text-[#F7F5F0] leading-[1.14] tracking-[0.005em]">
                    {fourth.title}
                  </h3>
                  <p className="mt-4 text-base text-[#F7F5F0]/82 leading-[1.7] tracking-[0.01em] max-w-[48ch]">
                    {fourth.description}
                  </p>
                </div>
                <p className="pt-5 border-t border-[#F7F5F0]/15 text-sm text-[#D9A78B] tracking-[0.01em]">
                  {fourth.note}
                </p>
              </div>

              <div className="md:col-span-4 p-5 md:p-6 md:pl-0 flex items-center">
                <ResilientImage
                  src={SITE_CONFIG.images.watercolorSea}
                  alt="Ilustração em aquarela sobre caderno manuscrito retratando um salto em direção ao mar"
                  fallbackLabel="Novos ciclos"
                  className="w-full aspect-[4/3] md:aspect-[3/4] rounded-2xl border border-[#F7F5F0]/15"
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
