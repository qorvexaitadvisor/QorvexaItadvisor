import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B1F3A] border-b border-[#F7F5F0]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Qorvexa IT Advisor home"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-[6px]"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden min-[900px]:flex items-center gap-6 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#C9A24B]'
                    : 'text-[#B8C2D9] hover:text-[#F7F5F0]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#C9A24B] transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary action + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden min-[900px]:inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold text-[#0B1F3A] bg-[#C9A24B] hover:bg-[#B89038] rounded-[6px] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Get Free Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="min-[900px]:hidden inline-flex items-center justify-center w-11 h-11 rounded-[6px] border border-[#F7F5F0]/20 text-[#F7F5F0] hover:border-[#C9A24B] hover:text-[#C9A24B] transition-colors duration-150"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="min-[900px]:hidden bg-[#081529] border-t border-[#F7F5F0]/10 px-5 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`px-3 py-3 rounded-[6px] text-[16px] font-medium transition-colors duration-150 ${
                    isActive
                      ? 'bg-[#102A4C] text-[#C9A24B]'
                      : 'text-[#F7F5F0] hover:bg-[#102A4C]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="mt-3 inline-flex items-center justify-center w-full px-5 py-3 text-[15px] font-semibold text-[#0B1F3A] bg-[#C9A24B] hover:bg-[#B89038] rounded-[6px] transition-colors duration-150"
            >
              Get Free Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
