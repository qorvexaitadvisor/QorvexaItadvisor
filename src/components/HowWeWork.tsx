import React from 'react';
import { Check, ShieldCheck, Zap } from 'lucide-react';
import { PROCESS_STEPS, TRUST_POINTS } from '../data/siteData';
import { Reveal } from './Reveal';

const TrustIcon: React.FC<{ id: string }> = ({ id }) => {
  const props = {
    size: 18,
    strokeWidth: 2,
    className: 'text-[#C9A24B] shrink-0',
    'aria-hidden': true as const,
  };

  if (id === 'security') return <ShieldCheck {...props} />;
  if (id === 'response') return <Zap {...props} />;
  return <Check {...props} />;
};

export const HowWeWork: React.FC = () => {
  return (
    <section
      id="how-we-work"
      className="bg-[#F7F5F0] text-[#0B1F3A] py-16 sm:py-20 border-t border-[#E3E0D8]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-[600px] mb-12">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C9A24B] mb-2">
              OUR PROCESS
            </p>
            <h2
              className="text-[32px] sm:text-[40px] font-bold text-[#0B1F3A] leading-[1.15]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              How we work
            </h2>
          </div>
        </Reveal>

        {/* Compact 4-step horizontal timeline */}
        <Reveal delayMs={80}>
          <div className="relative">
            {/* Horizontal connecting line on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[20px] left-[20px] right-[20px] h-[1px] bg-[#E3E0D8]"
            />

            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {PROCESS_STEPS.map((step) => (
                <li
                  key={step.stepNumber}
                  className="relative bg-[#FFFFFF] lg:bg-transparent border border-[#E3E0D8] lg:border-0 rounded-[6px] p-5 lg:p-0"
                >
                  <div className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-[6px] bg-[#0B1F3A] text-[#C9A24B] text-[14px] font-bold tabular-nums mb-4">
                    {step.stepNumber}
                  </div>
                  <h3
                    className="text-[20px] font-bold text-[#0B1F3A] mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[15px] text-[#5B6B80] leading-[1.55]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* 3 concise value points */}
        <Reveal delayMs={140}>
          <div className="mt-12 pt-8 border-t border-[#E3E0D8] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
            {TRUST_POINTS.map((point) => (
              <div
                key={point.id}
                className="flex items-center gap-3 bg-[#FFFFFF] border border-[#E3E0D8] rounded-[6px] px-4 py-3.5"
              >
                <TrustIcon id={point.id} />
                <span className="text-[15px] font-semibold text-[#0B1F3A]">
                  {point.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
