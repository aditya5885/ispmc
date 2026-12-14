import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { SectionDivider } from '../UI/SectionDivider';
import { useScrollReveal } from '../../hooks/useScrollReveal';

interface FAQProps {
  onRequestQuote: () => void;
}

export const FAQ: React.FC<FAQProps> = ({ onRequestQuote }) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>(0.1);
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" ref={ref} className="bg-white py-14 md:py-24 border-t border-[#14213D]/6">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left Sticky Header Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="eyebrow">Frequently Asked Questions</p>
            <h2 className="mt-3 font-editorial text-[28px] md:text-[40px] font-semibold text-[#14213D] leading-[1.15]">
              Clear Answers Before We Begin
            </h2>
            <SectionDivider className="my-5" />
            <p className="text-[15.5px] leading-[1.7] text-[#2B3245]">
              Have a specific site requirement, tender scope or maintenance schedule to discuss? Our
              team is ready to advise.
            </p>
            <button
              type="button"
              onClick={onRequestQuote}
              className="mt-6 btn-gold-outline cursor-pointer"
            >
              Ask Our Consultancy Team
            </button>
          </div>

          {/* Right Accessible Accordion (One Open At A Time) */}
          <div className="lg:col-span-8 divide-y divide-[#14213D]/12 border-y border-[#14213D]/12">
            {siteConfig.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const buttonId = `faq-button-${faq.id}`;

              return (
                <div key={faq.id} className="py-5">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(faq.id)}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 group cursor-pointer"
                    >
                      <span className="font-editorial text-[21px] md:text-[23px] font-semibold text-[#14213D] group-hover:text-[#9A6A10] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#C8921A] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="pt-3 pr-6"
                  >
                    <p className="text-[15.5px] leading-[1.7] text-[#2B3245]">{faq.answer}</p>
                    {faq.needsConfirmation && faq.confirmationNote && (
                      <p className="mt-2 text-[12px] font-medium text-[#9A6A10]">
                        [Pending Client Approval: {faq.confirmationNote}]
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

