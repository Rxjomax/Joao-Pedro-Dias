import { DEMAND_ITEMS, SITE_CONFIG } from '../data/content';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

export function ForWhomSection() {
  const [first, second, third, fourth] = DEMAND_ITEMS;

  return (
    <section
      id="para-quem"
      aria-labelledby="para-quem-heading"
      className="py-20 sm:py-28 border-t border-[#E6E2D8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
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

        {/* Asymmetric Editorial Bento Grid with João Pedro's Real Visuals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Card 01: Wide Featured Split Card with Arched Golden Window Photo */}
          <Reveal className="lg:col-span-7">
            <article className="h-full rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-colors duration-200 hover:border-[#B07D62]/60">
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
            </article>
          </Reveal>

          {/* Card 02: Warm Sand Soft Surface */}
          <Reveal delay={0.07} className="lg:col-span-5">
            <article className="h-full rounded-3xl bg-[#EFECE4] p-7 sm:p-9 flex flex-col justify-between gap-6 transition-colors duration-200 hover:bg-[#EAE6DC]">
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
            </article>
          </Reveal>

          {/* Card 03: Clean White Surface with Authentic "Dar nome" Graphic */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <article className="h-full rounded-3xl bg-[#FFFFFF] border border-[#E6E2D8] p-7 sm:p-9 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-[#B07D62]/60">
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
            </article>
          </Reveal>

          {/* Card 04: Deep Moss Focal Anchor with Authentic Watercolor Artwork */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <article className="h-full rounded-3xl bg-[#1E2A24] text-[#F7F5F0] overflow-hidden grid grid-cols-1 md:grid-cols-12">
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
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
