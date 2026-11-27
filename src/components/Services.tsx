import React from 'react';
import {
  Blocks,
  Cloud,
  Code2,
  Compass,
  Globe,
  Layout,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { SERVICES_LIST, ServiceIconKey } from '../data/siteData';
import { Reveal } from './Reveal';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const ServiceIcon: React.FC<{ iconKey: ServiceIconKey }> = ({ iconKey }) => {
  const props = {
    size: 24,
    strokeWidth: 1.8,
    className: 'text-[#C9A24B] shrink-0',
    'aria-hidden': true as const,
  };

  switch (iconKey) {
    case 'globe':
      return <Globe {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'layout':
      return <Layout {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'cloud':
      return <Cloud {...props} />;
    case 'wrench':
      return <Wrench {...props} />;
    case 'blocks':
      return <Blocks {...props} />;
  }
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="bg-[#F7F5F0] text-[#0B1F3A] py-16 sm:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-[600px] mb-10 sm:mb-12">
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#C9A24B] mb-2">
              OUR SERVICES
            </p>
            <h2
              className="text-[32px] sm:text-[40px] font-bold text-[#0B1F3A] leading-[1.15]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              What we do
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES_LIST.map((service, index) => {
            if (service.featured) {
              return (
                <Reveal
                  key={service.id}
                  delayMs={Math.min(index * 40, 240)}
                  className="md:col-span-2 lg:col-span-2"
                >
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="w-full h-full text-left bg-[#0B1F3A] border border-[#C9A24B] rounded-[6px] p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-[2px] flex flex-col justify-between cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-3">
                          <ServiceIcon iconKey={service.icon} />
                          <h3
                            className="text-[20px] sm:text-[22px] font-bold text-[#F7F5F0] leading-snug"
                            style={{ fontFamily: 'var(--font-heading)' }}
                          >
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-[16px] text-[#B8C2D9] leading-[1.55] max-w-[560px]">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {service.highlights && (
                      <ul className="mt-5 pt-5 border-t border-[#F7F5F0]/12 grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-[14px] font-semibold text-[#F7F5F0]"
                          >
                            <span
                              aria-hidden="true"
                              className="w-1.5 h-1.5 bg-[#C9A24B] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </button>
                </Reveal>
              );
            }

            return (
              <Reveal key={service.id} delayMs={Math.min(index * 40, 240)}>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="w-full h-full text-left bg-[#FFFFFF] border border-[#E3E0D8] hover:border-[#C9A24B] rounded-[6px] p-6 transition-[border-color,transform] duration-200 hover:-translate-y-[2px] flex flex-col justify-start cursor-pointer"
                >
                  <div className="mb-3.5">
                    <ServiceIcon iconKey={service.icon} />
                  </div>
                  <h3
                    className="text-[18px] font-bold text-[#0B1F3A] leading-snug mb-1.5"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-[15px] text-[#5B6B80] leading-[1.5] line-clamp-2">
                    {service.description}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
