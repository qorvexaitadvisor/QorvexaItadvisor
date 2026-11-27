import { useCallback, useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { Faq } from './components/Faq';
import { Hero } from './components/Hero';
import { HowWeWork } from './components/HowWeWork';
import { Navbar } from './components/Navbar';
import { Services } from './components/Services';
import { WhatsAppButton } from './components/WhatsAppButton';
import { NAV_ITEMS, SERVICES_LIST } from './data/siteData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES_LIST[0].title
  );

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const navbarOffset = 68;
    const top =
      target.getBoundingClientRect().top + window.scrollY - navbarOffset;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    setActiveSection(sectionId);
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      navigateToSection('contact');
    },
    [navigateToSection]
  );

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);

    const handleScroll = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight - scrollBottom <= 40) {
        setActiveSection('contact');
        return;
      }

      const triggerY = window.scrollY + 140;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= triggerY) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1F3A]">
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

      <main className="flex-1">
        <Hero onNavigate={navigateToSection} />
        <Services onSelectService={handleSelectService} />
        <HowWeWork />
        <Faq />
      </main>

      <ContactFooter
        selectedService={selectedService}
        onNavigate={navigateToSection}
      />

      <WhatsAppButton />
    </div>
  );
}
