import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer hexagon in solid gold */}
        <polygon
          points="18,2 32,10 32,26 18,34 4,26 4,10"
          stroke="#C9A24B"
          strokeWidth="2.2"
          fill="none"
          strokeLinejoin="miter"
        />
        {/* Crisp geometric Q mark inside */}
        <circle
          cx="17.5"
          cy="17.5"
          r="6.2"
          stroke="#C9A24B"
          strokeWidth="2.2"
          fill="none"
        />
        <line
          x1="19.5"
          y1="19.5"
          x2="24.5"
          y2="24.5"
          stroke="#C9A24B"
          strokeWidth="2.4"
          strokeLinecap="square"
        />
      </svg>
      <span
        className="text-[17px] sm:text-[18px] font-bold tracking-[-0.02em] text-[#F7F5F0]"
        style={{ fontFamily: 'var(--font-heading)' }}
      >
        Qorvexa <span className="text-[#C9A24B]">IT Advisor</span>
      </span>
    </span>
  );
};
