import React from 'react';
import { SITE_INFO } from '../data/siteData';

export const WhatsAppButton: React.FC = () => {
  return (
    <a
      href={SITE_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Qorvexa IT Advisor on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-[6px] bg-[#25D366] text-[#FFFFFF] hover:brightness-95 transition-[transform,filter] duration-150 hover:-translate-y-[2px]"
      style={{ boxShadow: '0 8px 20px rgba(0, 0, 0, 0.25)' }}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.75 15.96C17.51 16.64 16.34 17.26 15.79 17.34C15.29 17.42 14.66 17.45 13.97 17.23C13.55 17.1 13.01 16.92 12.33 16.63C9.44 15.38 7.55 12.47 7.41 12.28C7.27 12.09 6.24 10.72 6.24 9.3C6.24 7.88 6.98 7.19 7.24 6.9C7.51 6.61 7.82 6.54 8.01 6.54C8.2 6.54 8.4 6.54 8.57 6.55C8.75 6.56 8.99 6.48 9.23 7.06C9.47 7.64 10.05 9.07 10.12 9.21C10.19 9.35 10.24 9.52 10.14 9.71C10.05 9.9 10 10.02 9.85 10.19C9.71 10.36 9.55 10.57 9.42 10.7C9.28 10.84 9.13 11 9.3 11.29C9.47 11.58 10.05 12.53 10.91 13.3C12.02 14.29 12.95 14.6 13.24 14.74C13.53 14.88 13.7 14.86 13.87 14.67C14.04 14.48 14.6 13.82 14.79 13.53C14.98 13.24 15.17 13.29 15.44 13.39C15.71 13.49 17.13 14.19 17.42 14.33C17.71 14.47 17.9 14.54 17.97 14.66C18.04 14.78 18.04 15.28 17.75 15.96Z" />
      </svg>
    </a>
  );
};
