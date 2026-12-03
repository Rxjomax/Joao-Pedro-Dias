import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FAQ_ITEMS, getWhatsAppUrl } from '../data/content';
import { AnimatedDivider } from './AnimatedDivider';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const prefersReducedMotion = useReducedMotion();
  const whatsappUrl = getWhatsAppUrl(
    'Olá, João Pedro. Tenho uma dúvida sobre o funcionamento das sessões de psicoterapia.'
  );

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-heading"
      className="py-20 sm:py-28 relative"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedDivider className="mb-20 sm:mb-28 -mt-20 sm:-mt-28" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Sticky Left Editorial Intro */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-sm font-medium tracking-[0.03em] text-[#B54812] mb-3">
              Perguntas frequentes
            </p>
            <h2
              id="duvidas-heading"
              className="font-serif font-normal text-[#1E2A24] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1] tracking-[-0.015em]"
            >
              Dúvidas comuns antes de{' '}
              <em className="italic font-normal text-[#C85A17]">começar</em>.
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#5C645F] max-w-[38ch]">
              Começar um processo terapêutico costuma despertar perguntas práticas. Se a
              sua dúvida não estiver aqui, fique à vontade para escrever diretamente.
            </p>

            <div className="mt-7">
              <motion.a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                className="inline-flex items-center gap-2 min-h-[48px] text-[15px] font-medium text-[#1E2A24] hover:text-[#B54812] transition-colors whitespace-nowrap group"
              >
                <span className="editorial-underline">Enviar uma pergunta no WhatsApp</span>
                <ArrowUpRight
                  className="w-4 h-4 text-[#C85A17] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.a>
            </div>
          </Reveal>

          {/* Fluid Animated Hairline Accordion */}
          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-[#DF6D27]/35 divide-y divide-[#DF6D27]/20">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-button-${item.id}`;

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="w-full min-h-[64px] py-5 sm:py-6 flex items-center justify-between gap-5 text-left group cursor-pointer"
                      >
                        <span
                          className={`font-serif text-[1.35rem] sm:text-[1.55rem] font-normal leading-[1.25] transition-colors duration-200 ${
                            isOpen
                              ? 'text-[#B54812]'
                              : 'text-[#1E2A24] group-hover:text-[#B54812]'
                          }`}
                        >
                          {item.question}
                        </span>
                        <motion.span
                          aria-hidden="true"
                          animate={prefersReducedMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            isOpen
                              ? 'bg-[#B84A14] border-[#B84A14] text-[#FFFFFF]'
                              : 'bg-[#FAF0E6]/60 border-[#DF6D27]/35 text-[#B54812] group-hover:border-[#DF6D27]'
                          }`}
                        >
                          <Plus className="w-4 h-4" />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.34,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pr-2 sm:pr-12">
                            <p className="text-base leading-[1.72] text-[#5C645F] max-w-[62ch]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
