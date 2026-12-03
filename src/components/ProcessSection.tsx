import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { PROCESS_STEPS, getWhatsAppUrl } from '../data/content';
import { AnimatedDivider } from './AnimatedDivider';
import { Reveal } from './Reveal';

export function ProcessSection() {
  const timelineRef = useRef<HTMLOListElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedDivider className="mb-20 sm:mb-28 -mt-20 sm:-mt-28" />

        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-[0.03em] text-[#B54812] mb-3">
                Como funcionam as sessões
              </p>
              <h2
                id="como-funciona-heading"
                className="font-serif font-normal text-[#1E2A24] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em]"
              >
                Um começo simples, transparente e{' '}
                <em className="italic font-normal text-[#C85A17]">sem pressa</em>.
              </h2>
            </div>

            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="inline-flex items-center gap-2 min-h-[48px] text-[15px] font-medium text-[#1E2A24] hover:text-[#B54812] transition-colors whitespace-nowrap self-start lg:self-end group"
            >
              <span className="editorial-underline">Consultar horários disponíveis</span>
              <ArrowUpRight
                className="w-4 h-4 text-[#C85A17] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </motion.a>
          </div>
        </Reveal>

        {/* Scroll-Drawn Horizontal Timeline (Desktop) & Vertical Timeline (Mobile) */}
        <ol
          ref={timelineRef}
          className="relative grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10"
        >
          {/* Desktop Base Track + Scroll-Drawn Burnt Orange Progress Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[22px] left-0 right-0 h-px bg-[#DF6D27]/25"
          />
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: smoothProgress }}
              className="hidden lg:block absolute top-[21.5px] left-0 right-0 h-[2px] bg-[#DF6D27] origin-left"
            />
          )}

          {/* Mobile Base Track + Scroll-Drawn Vertical Burnt Orange Progress Line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-5 bottom-5 left-[21px] w-px bg-[#DF6D27]/25"
          />
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: smoothProgress }}
              className="lg:hidden absolute top-5 bottom-5 left-[20.5px] w-[2px] bg-[#DF6D27] origin-top"
            />
          )}

          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.12}>
              <li className="relative pl-16 lg:pl-0 lg:pt-16 flex flex-col">
                {/* Animated Step Node */}
                <motion.div
                  initial={prefersReducedMotion ? false : { scale: 0.78, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.14,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute left-0 top-0 w-11 h-11 rounded-full bg-[#F6E8DC] border-2 border-[#DF6D27] flex items-center justify-center font-serif text-lg font-medium text-[#B54812] tabular-nums shadow-[0_0_0_5px_#F7F5F0]"
                >
                  {step.number}
                </motion.div>

                <p className="text-xs font-medium tracking-[0.04em] text-[#B54812] mb-2">
                  {step.summary}
                </p>

                <h3 className="font-serif text-[1.75rem] sm:text-[1.95rem] font-normal text-[#1E2A24] leading-[1.15]">
                  {step.title}
                </h3>

                <p className="mt-3.5 text-base leading-[1.7] text-[#5C645F] max-w-[44ch]">
                  {step.detail}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
