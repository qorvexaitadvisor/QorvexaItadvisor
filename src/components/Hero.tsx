import React from 'react';
import { HERO_CONTENT } from '../data/siteData';
import { HeroGraphics } from './HeroGraphics';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section
      id="home"
      className="relative bg-[#0B1F3A] text-[#F7F5F0] min-h-[90vh] flex items-center py-10 min-[900px]:py-14 overflow-x-clip"
    >
      <div className="max-w-[1200px] w-full mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col min-[900px]:flex-row min-[900px]:items-center gap-10 min-[900px]:gap-8">
          {/* Left Column (~55%): Value Proposition & Actions */}
          <div className="w-full min-[900px]:w-[55%] min-w-0">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C9A24B] mb-4">
              {HERO_CONTENT.eyebrow}
            </p>

            <h1
              className="font-extrabold text-[#F7F5F0] leading-[1.05] tracking-[-0.03em] text-[clamp(2.7rem,5vw,5.5rem)]"
              style={{ fontFamily: 'var(--font-heading)', textWrap: 'balance' }}
            >
              {HERO_CONTENT.headlinePrefix}
              <span className="text-[#C9A24B]">{HERO_CONTENT.headlineHighlight}</span>
              {HERO_CONTENT.headlineSuffix}
            </h1>

            <p className="mt-5 text-[17px] sm:text-[18px] text-[#B8C2D9] max-w-[540px] leading-[1.6]">
              {HERO_CONTENT.subheading}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-flex items-center justify-center px-6 py-3.5 text-[15px] font-semibold text-[#0B1F3A] bg-[#C9A24B] hover:bg-[#B89038] rounded-[6px] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {HERO_CONTENT.primaryCta}
              </a>

              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services');
                }}
                className="inline-flex items-center justify-center px-6 py-3.5 text-[15px] font-semibold text-[#F7F5F0] border border-[#F7F5F0]/70 hover:border-[#C9A24B] hover:text-[#C9A24B] rounded-[6px] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>
          </div>

          {/* Right Column (~45%): Floating Wireframes + 3 Floating Cards */}
          <div className="w-full min-[900px]:w-[45%] max-h-[320px] min-[900px]:max-h-[480px] flex items-center justify-center">
            <HeroGraphics />
          </div>
        </div>
      </div>
    </section>
  );
};
