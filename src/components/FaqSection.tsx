import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { FAQ_ITEMS, getWhatsAppUrl } from '../data/content';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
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
      className="py-20 sm:py-28 border-t border-[#E6E2D8]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Sticky Left Editorial Intro */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-sm font-medium tracking-[0.03em] text-[#8A5A40] mb-3">
              Perguntas frequentes
            </p>
            <h2
              id="duvidas-heading"
              className="font-serif font-normal text-[#1E2A24] text-[clamp(2rem,3.4vw,3.1rem)] leading-[1.1] tracking-[-0.015em]"
            >
              Dúvidas comuns antes de{' '}
              <em className="italic font-normal text-[#8A5A40]">começar</em>.
            </h2>
            <p className="mt-5 text-base leading-[1.7] text-[#5C645F] max-w-[38ch]">
              Começar um processo terapêutico costuma despertar perguntas práticas. Se a
              sua dúvida não estiver aqui, fique à vontade para escrever diretamente.
            </p>

            <div className="mt-7">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[48px] text-[15px] font-medium text-[#1E2A24] hover:text-[#8A5A40] transition-colors whitespace-nowrap"
              >
                <span className="editorial-underline">Enviar uma pergunta no WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 text-[#8A5A40]" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          {/* Hairline-Divided Accessible Accordion */}
          <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
            <div className="border-t border-[#E6E2D8] divide-y divide-[#E6E2D8]">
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
                        <span className="font-serif text-[1.35rem] sm:text-[1.55rem] font-normal text-[#1E2A24] leading-[1.25] group-hover:text-[#8A5A40] transition-colors duration-200">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`w-9 h-9 rounded-full border border-[#E6E2D8] flex items-center justify-center shrink-0 text-[#1E2A24] transition-all duration-200 ${
                            isOpen
                              ? 'bg-[#1E2A24] border-[#1E2A24] text-[#F7F5F0] rotate-45'
                              : 'bg-[#FFFFFF] group-hover:border-[#B07D62]'
                          }`}
                        >
                          <Plus className="w-4 h-4" />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      hidden={!isOpen}
                      className="pb-6 pr-2 sm:pr-12"
                    >
                      <p className="text-base leading-[1.72] text-[#5C645F] max-w-[62ch]">
                        {item.answer}
                      </p>
                    </div>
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
