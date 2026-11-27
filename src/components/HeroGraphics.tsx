import React from 'react';
import { Cloud, Code2 } from 'lucide-react';
import { HERO_CARDS } from '../data/siteData';

const CardIcon: React.FC<{ type: 'contracts' | 'apps' | 'cloud' }> = ({ type }) => {
  if (type === 'contracts') {
    return <Code2 size={24} strokeWidth={1.8} className="text-[#C9A24B] shrink-0" aria-hidden="true" />;
  }
  if (type === 'cloud') {
    return <Cloud size={24} strokeWidth={1.8} className="text-[#C9A24B] shrink-0" aria-hidden="true" />;
  }
  // Custom crisp laptop + mobile phone line icon (24px)
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#C9A24B"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect x="2" y="5" width="14" height="10" rx="1.5" />
      <line x1="1" y1="18" x2="14" y2="18" />
      <rect x="16" y="8" width="6" height="11" rx="1.2" />
      <line x1="18.5" y1="16.5" x2="19.5" y2="16.5" />
    </svg>
  );
};

export const HeroGraphics: React.FC = () => {
  const cardPositions = [
    // Card 1: top-left
    'top-[8px] left-0 min-[900px]:top-[28px] min-[900px]:left-[8px] hero-card-float-1',
    // Card 2: middle-right slightly overlapping the hexagon
    'top-[108px] right-0 min-[900px]:top-[176px] min-[900px]:right-[4px] hero-card-float-2',
    // Card 3: bottom-left
    'top-[208px] left-[8px] min-[900px]:top-auto min-[900px]:bottom-[30px] min-[900px]:left-[24px] hero-card-float-3',
  ];

  return (
    <div
      className="relative w-full h-[304px] min-[900px]:h-[480px] select-none"
      aria-label="Visual diagram of smart contracts, web and mobile apps, and cloud deployment"
    >
      {/* Freely floating wireframe geometry and node network on the navy hero background */}
      <svg
        viewBox="0 0 500 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {/* Subtle drifting network lines and small nodes */}
        <g className="hero-wire-drift">
          <line x1="78" y1="92" x2="220" y2="148" stroke="#F7F5F0" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="220" y1="148" x2="365" y2="88" stroke="#C9A24B" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="220" y1="148" x2="265" y2="270" stroke="#F7F5F0" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="265" y1="270" x2="412" y2="225" stroke="#C9A24B" strokeOpacity="0.32" strokeWidth="1" />
          <line x1="265" y1="270" x2="145" y2="388" stroke="#F7F5F0" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="145" y1="388" x2="352" y2="402" stroke="#C9A24B" strokeOpacity="0.32" strokeWidth="1" />

          <circle cx="78" cy="92" r="3" fill="#C9A24B" fillOpacity="0.55" />
          <circle cx="220" cy="148" r="3.5" fill="#F7F5F0" fillOpacity="0.4" />
          <circle cx="365" cy="88" r="3" fill="#C9A24B" fillOpacity="0.5" />
          <circle cx="265" cy="270" r="3.5" fill="#C9A24B" fillOpacity="0.5" />
          <circle cx="412" cy="225" r="3" fill="#F7F5F0" fillOpacity="0.4" />
          <circle cx="145" cy="388" r="3" fill="#C9A24B" fillOpacity="0.45" />
          <circle cx="352" cy="402" r="3" fill="#F7F5F0" fillOpacity="0.38" />
        </g>

        {/* Central wireframe hexagon + inner ring in gold (45%) & off-white (30%) */}
        <g className="hero-wire-spin">
          <polygon
            points="275,92 385,155 385,281 275,344 165,281 165,155"
            stroke="#C9A24B"
            strokeOpacity="0.45"
            strokeWidth="1.4"
            fill="none"
          />
          <polygon
            points="275,126 355,172 355,264 275,310 195,264 195,172"
            stroke="#F7F5F0"
            strokeOpacity="0.3"
            strokeWidth="1"
            fill="none"
          />
        </g>

        {/* Outer rotating orbital ring */}
        <g className="hero-wire-spin-reverse">
          <circle
            cx="275"
            cy="218"
            r="164"
            stroke="#F7F5F0"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="6 10"
            fill="none"
          />
          <circle
            cx="275"
            cy="218"
            r="96"
            stroke="#C9A24B"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="3 8"
            fill="none"
          />
        </g>

        {/* Isometric wireframe cube - top right */}
        <g className="hero-wire-drift-delayed">
          <polygon
            points="395,58 438,83 438,133 395,158 352,133 352,83"
            stroke="#C9A24B"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            fill="none"
          />
          <polyline
            points="352,83 395,108 438,83"
            stroke="#C9A24B"
            strokeOpacity="0.45"
            strokeWidth="1.1"
            fill="none"
          />
          <line
            x1="395"
            y1="108"
            x2="395"
            y2="158"
            stroke="#C9A24B"
            strokeOpacity="0.45"
            strokeWidth="1.1"
          />
        </g>

        {/* Smaller wireframe cube - bottom right */}
        <g className="hero-wire-drift">
          <polygon
            points="365,332 399,352 399,392 365,412 331,392 331,352"
            stroke="#F7F5F0"
            strokeOpacity="0.3"
            strokeWidth="1.1"
            fill="none"
          />
          <polyline
            points="331,352 365,372 399,352"
            stroke="#F7F5F0"
            strokeOpacity="0.3"
            strokeWidth="1"
            fill="none"
          />
          <line
            x1="365"
            y1="372"
            x2="365"
            y2="412"
            stroke="#F7F5F0"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
        </g>

        {/* Small wireframe hexagon - top left of graphics stage */}
        <g className="hero-wire-spin">
          <polygon
            points="105,152 135,169 135,204 105,221 75,204 75,169"
            stroke="#F7F5F0"
            strokeOpacity="0.28"
            strokeWidth="1"
            fill="none"
          />
        </g>
      </svg>

      {/* 3 Staggered Floating Cards */}
      {HERO_CARDS.map((card, index) => (
        <div
          key={card.id}
          className={`absolute z-10 w-[205px] min-[900px]:w-[220px] bg-[#102A4C] border border-[#C9A24B]/40 hover:border-[#C9A24B] rounded-[6px] px-[14px] py-[12px] min-[900px]:px-[16px] min-[900px]:py-[14px] transition-colors duration-200 ${cardPositions[index]}`}
          style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)' }}
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5">
              <CardIcon type={card.icon} />
            </div>
            <div className="min-w-0">
              <h2
                className="text-[14px] min-[900px]:text-[15px] font-bold text-[#F7F5F0] leading-snug"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {card.title}
              </h2>
              <p className="mt-0.5 text-[13px] min-[900px]:text-[14px] text-[#B8C2D9] leading-snug">
                {card.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
