import { ArrowUpRight } from 'lucide-react';
import { PROCESS_STEPS, getWhatsAppUrl } from '../data/content';
import { Reveal } from './Reveal';

export function ProcessSection() {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="py-20 sm:py-28 border-t border-[#E6E2D8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
            <div className="max-w-2xl">
              <p className="text-sm font-medium tracking-[0.03em] text-[#8A5A40] mb-3">
                Como funciona a psicoterapia
              </p>
              <h2
                id="como-funciona-heading"
                className="font-serif font-normal text-[#1E2A24] text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] tracking-[-0.015em]"
              >
                Um começo simples, transparente e{' '}
                <em className="italic font-normal text-[#8A5A40]">sem pressa</em>.
              </h2>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[48px] text-[15px] font-medium text-[#1E2A24] hover:text-[#8A5A40] transition-colors whitespace-nowrap self-start lg:self-end"
            >
              <span className="editorial-underline">Consultar horários disponíveis</span>
              <ArrowUpRight className="w-4 h-4 text-[#8A5A40]" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Horizontal Timeline on Desktop, Vertical Guided Sequence on Mobile */}
        <ol className="relative grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-10">
          {/* Desktop Continuous Horizontal Guide Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[22px] left-0 right-0 h-px bg-[#E6E2D8]"
          />

          {/* Mobile Continuous Vertical Guide Line */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-5 bottom-5 left-[21px] w-px bg-[#E6E2D8]"
          />

          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <li className="relative pl-14 lg:pl-0 lg:pt-14 flex flex-col">
                {/* Step Number Marker */}
                <div className="absolute left-0 top-0 w-11 h-11 rounded-full bg-[#F7F5F0] border border-[#B07D62]/70 flex items-center justify-center font-serif text-lg text-[#8A5A40] tabular-nums">
                  {step.number}
                </div>

                <p className="text-xs font-medium tracking-[0.04em] text-[#8A5A40] mb-2">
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
