import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { Reveal } from './Reveal';

export const Faq: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#F7F5F0] text-[#0B1F3A] py-16 sm:py-20 border-t border-[#E3E0D8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C9A24B] mb-2">
              FAQ
            </p>
            <h2
              className="text-[32px] sm:text-[40px] font-bold text-[#0B1F3A] leading-[1.15]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Common questions
            </h2>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-8">
            <div className="space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `${item.id}-panel`;
                const buttonId = `${item.id}-button`;

                return (
                  <div
                    key={item.id}
                    className={`bg-[#FFFFFF] border rounded-[6px] transition-colors duration-200 ${
                      isOpen ? 'border-[#C9A24B]' : 'border-[#E3E0D8] hover:border-[#C9A24B]'
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
                      >
                        <span
                          className="text-[17px] font-bold text-[#0B1F3A] leading-snug"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] bg-[#F7F5F0] text-[#0B1F3A] shrink-0"
                        >
                          {isOpen ? (
                            <Minus size={16} className="text-[#C9A24B]" />
                          ) : (
                            <Plus size={16} className="text-[#0B1F3A]" />
                          )}
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="px-5 pb-5 sm:px-6 sm:pb-5 pt-0 text-[15px] text-[#5B6B80] leading-[1.6]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
