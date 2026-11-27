import { useRef } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '../data/content';
import { AnimatedDivider } from './AnimatedDivider';
import { Reveal } from './Reveal';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const photosRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: photosRef,
    offset: ['start end', 'end start'],
  });

  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [16, -16]);
  const secondaryLeftY = useTransform(scrollYProgress, [0, 1], [24, -10]);
  const secondaryRightY = useTransform(scrollYProgress, [0, 1], [10, -24]);

  const credentials = [
    {
      label: 'Registro profissional',
      content: `${SITE_CONFIG.crp} · Conselho Regional de Psicologia de Pernambuco`,
    },
    {
      label: 'Formação',
      content: `Psicólogo Clínico graduado pela ${SITE_CONFIG.university}`,
    },
    {
      label: 'Atuação esportiva',
      content: (
        <>
          Psicólogo da{' '}
          <a
            href={SITE_CONFIG.clubInstagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#1E2A24] underline decoration-[#B07D62]/60 underline-offset-4 hover:text-[#8A5A40] transition-colors"
          >
            @basedonauticope
          </a>
        </>
      ),
    },
    {
      label: 'Atendimento',
      content: `Presencial em ${SITE_CONFIG.city} e Online para todo o Brasil`,
    },
  ];

  return (
    <section
      id="sobre"
      aria-labelledby="sobre-heading"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedDivider className="mb-20 sm:mb-28 -mt-20 sm:-mt-28" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Editorial Photo Composition with Scroll Parallax Depth */}
          <div ref={photosRef} className="lg:col-span-5">
            <div className="max-w-[460px] lg:max-w-none mx-auto lg:mx-0 space-y-4">
              <motion.figure
                style={prefersReducedMotion ? undefined : { y: mainPhotoY }}
              >
                <Reveal>
                  <ResilientImage
                    src={SITE_CONFIG.images.studioSpace}
                    alt="Consultório presencial do psicólogo João Pedro Dias em Recife, com parede verde-oliva, poltrona clara e luz natural"
                    fallbackLabel="Consultório em Recife"
                    className="aspect-[3/4] w-full rounded-3xl border border-[#E6E2D8] shadow-[0_14px_38px_rgba(30,42,36,0.06)]"
                    imgClassName="object-center"
                  />
                  <figcaption className="mt-3 text-xs sm:text-sm text-[#5C645F] leading-relaxed">
                    Consultório presencial em Recife — um espaço reservado, silencioso e
                    acolhedor para escuta sem pressa.
                  </figcaption>
                </Reveal>
              </motion.figure>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <motion.figure
                  style={prefersReducedMotion ? undefined : { y: secondaryLeftY }}
                >
                  <Reveal delay={0.1}>
                    <ResilientImage
                      src={SITE_CONFIG.images.graduationPortrait}
                      alt="João Pedro Dias sorrindo com seu diploma de Psicologia pela UFPE"
                      fallbackLabel="Formação UFPE"
                      className="aspect-[4/5] w-full rounded-2xl border border-[#E6E2D8]"
                      imgClassName="object-top"
                    />
                  </Reveal>
                </motion.figure>
                <motion.figure
                  style={prefersReducedMotion ? undefined : { y: secondaryRightY }}
                >
                  <Reveal delay={0.18}>
                    <ResilientImage
                      src={SITE_CONFIG.images.poetryRain}
                      alt="Anotação manuscrita em papel artesanal publicada no @jpdiaspsi: Chuva, ecoava, me faz harmonia"
                      fallbackLabel="Escrita e escuta"
                      className="aspect-[4/5] w-full rounded-2xl border border-[#E6E2D8]"
                      imgClassName="object-center"
                    />
                  </Reveal>
                </motion.figure>
              </div>
            </div>
          </div>

          {/* Biography & Staggered Credentials */}
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7 flex flex-col">
            <p className="text-sm font-medium tracking-[0.03em] text-[#8A5A40] mb-3">
              Sobre João Pedro Dias
            </p>

            <h2
              id="sobre-heading"
              className="font-serif font-normal text-[#1E2A24] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em]"
            >
              Escuta clínica ética, presença{' '}
              <em className="italic font-normal text-[#8A5A40]">humana</em> e cuidado
              com cada detalhe.
            </h2>

            <div className="mt-7 space-y-5 text-base sm:text-[1.05rem] leading-[1.72] text-[#5C645F] max-w-[60ch]">
              <p>
                Sou João Pedro Dias, psicólogo clínico graduado pela Universidade Federal
                de Pernambuco (UFPE) e registrado no {SITE_CONFIG.crp}. Além da prática em
                consultório em Recife e no atendimento online, atuo também como psicólogo
                nas categorias de base do Náutico.
              </p>
              <p>
                Acredito em uma psicoterapia que une rigor ético, sensibilidade e
                proximidade real — onde dar nome ao que se sente deixa de ser um peso
                solitário e se torna ponto de partida para construir caminhos mais
                possíveis e autênticos.
              </p>
            </div>

            {/* Staggered Hairline Credential List */}
            <dl className="mt-10 border-t border-[#E6E2D8] divide-y divide-[#E6E2D8]">
              {credentials.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                >
                  <dt className="sm:col-span-4 text-sm font-medium text-[#1E2A24]">
                    {item.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-[15px] text-[#5C645F]">
                    {item.content}
                  </dd>
                </motion.div>
              ))}
            </dl>

            {/* Stylized Instagram Link */}
            <div className="mt-9">
              <motion.a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.18 }}
                className="group inline-flex items-center justify-between gap-4 w-full sm:w-auto min-h-[54px] px-6 py-3 rounded-2xl bg-[#FFFFFF] border border-[#E6E2D8] hover:border-[#B07D62] hover:shadow-[0_10px_28px_rgba(30,42,36,0.06)] transition-all duration-200"
              >
                <span className="inline-flex items-center gap-3 text-sm sm:text-[15px] text-[#1E2A24]">
                  <Instagram
                    className="w-[18px] h-[18px] text-[#8A5A40] shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    Acompanhe reflexões e textos no{' '}
                    <strong className="font-semibold text-[#1E2A24]">
                      {SITE_CONFIG.instagramHandle}
                    </strong>
                  </span>
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#8A5A40] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
