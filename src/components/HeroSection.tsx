import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/content';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const frameOutlineY = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              {...fadeUp(0.02)}
              className="text-sm font-medium tracking-[0.03em] text-[#8A5A40] mb-5 sm:mb-6"
            >
              Psicoterapia Online{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#B07D62]">
                ·
              </span>{' '}
              Presencial em Recife
            </motion.p>

            <motion.h1
              {...fadeUp(0.09)}
              className="font-serif font-normal text-[#1E2A24] text-[clamp(2.5rem,4.9vw,4.45rem)] leading-[1.06] tracking-[-0.018em] max-w-[16ch] sm:max-w-[18ch]"
            >
              Um espaço seguro para{' '}
              <em className="italic font-normal text-[#8A5A40]">dar nome</em> ao que você
              sente e construir novos caminhos.
            </motion.h1>

            <motion.p
              {...fadeUp(0.17)}
              className="mt-6 sm:mt-7 text-base sm:text-[1.08rem] leading-[1.7] text-[#5C645F] max-w-[54ch]"
            >
              Psicoterapia clínica conduzida com ética, acolhimento e cuidado com cada
              detalhe. Um lugar para desacelerar, elaborar o que pesa e sustentar
              escolhas mais verdadeiras no seu próprio ritmo.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 w-full sm:w-auto"
            >
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.18 }}
                className="group inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 rounded-full bg-[#1E2A24] text-[#F7F5F0] text-[15px] font-medium hover:bg-[#2A3A32] transition-colors duration-200 whitespace-nowrap shadow-[0_6px_20px_rgba(30,42,36,0.12)]"
              >
                <span>Conversar pelo WhatsApp</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#D9A78B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#como-funciona"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[48px] px-2 text-[15px] font-medium text-[#1E2A24] hover:text-[#8A5A40] transition-colors duration-200 whitespace-nowrap group"
              >
                <span className="editorial-underline">Conhecer o processo</span>
                <ArrowDown
                  className="w-4 h-4 text-[#8A5A40] transition-transform duration-200 group-hover:translate-y-1"
                  aria-hidden="true"
                />
              </motion.a>
            </motion.div>

            {/* Quiet Unboxed Editorial Anchors */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-10 sm:mt-14 pt-6 border-t border-[#E6E2D8] w-full max-w-[54ch] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5C645F]"
            >
              <span>Psicólogo Clínico (UFPE)</span>
              <span aria-hidden="true" className="text-[#B07D62]">
                ·
              </span>
              <span>{SITE_CONFIG.crp}</span>
              <span aria-hidden="true" className="text-[#B07D62]">
                ·
              </span>
              <span>Recife e Online</span>
            </motion.div>
          </div>

          {/* Right Organic Portrait Column with Subtle Scroll Parallax */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none">
              {/* Architectural Offset Hairline drifting gently on scroll */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: frameOutlineY }}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.95, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -inset-2.5 sm:-inset-3 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 rounded-t-[11.5rem] sm:rounded-t-[14rem] rounded-b-[2rem] border border-[#B07D62]/35 pointer-events-none"
              />

              <motion.figure
                style={prefersReducedMotion ? undefined : { y: portraitY }}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.88, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <ResilientImage
                  src={SITE_CONFIG.images.heroPortrait}
                  alt="Retrato do psicólogo clínico João Pedro Dias com iluminação natural"
                  fallbackLabel={SITE_CONFIG.name}
                  loading="eager"
                  className="aspect-[3/4] w-full rounded-t-[11rem] sm:rounded-t-[14rem] rounded-b-[1.75rem] border border-[#E6E2D8] shadow-[0_18px_48px_rgba(30,42,36,0.08)]"
                  imgClassName="object-top"
                />
                <figcaption className="mt-3.5 flex items-center justify-between text-xs text-[#5C645F] px-1">
                  <span>{SITE_CONFIG.name}</span>
                  <span>{SITE_CONFIG.crp}</span>
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
