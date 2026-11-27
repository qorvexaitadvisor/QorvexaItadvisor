export type ServiceIconKey =
  | 'globe'
  | 'smartphone'
  | 'layout'
  | 'code'
  | 'compass'
  | 'cloud'
  | 'wrench'
  | 'blocks';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroCardItem {
  id: string;
  title: string;
  description: string;
  icon: 'contracts' | 'apps' | 'cloud';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  featured?: boolean;
  highlights?: string[];
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface TrustPoint {
  id: string;
  label: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_INFO = {
  brandName: 'Qorvexa IT Advisor',
  tagline: 'Smart IT. Secure Blockchain. Scalable Future.',
  phoneDisplay: '+92 329 7761258',
  phoneHref: 'tel:+923297761258',
  whatsappHref:
    'https://wa.me/923297761258?text=Hello%20Qorvexa%20IT%20Advisor%2C%20I%20would%20like%20to%20discuss%20a%20project.',
  email: 'qorvexaitadvisor@gmail.com',
  location: 'Lahore, Pakistan | Serving clients worldwide',
  businessHours: 'Mon to Sat, 10:00 AM to 7:00 PM (PKT)',
  copyright: '© 2026 Qorvexa IT Advisor',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'how-we-work', label: 'How We Work', href: '#how-we-work' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'IT CONSULTING & BLOCKCHAIN',
  headlinePrefix: 'Smart IT. Secure ',
  headlineHighlight: 'Blockchain.',
  headlineSuffix: ' Scalable Future.',
  subheading:
    'Reliable software, web, mobile and blockchain solutions for growing businesses.',
  primaryCta: 'Get Free Consultation',
  secondaryCta: 'Explore Services',
} as const;

export const HERO_CARDS: HeroCardItem[] = [
  {
    id: 'smart-contracts',
    title: 'Smart Contracts',
    description: 'Secure, audit-ready code',
    icon: 'contracts',
  },
  {
    id: 'web-mobile-apps',
    title: 'Web & Mobile Apps',
    description: 'Built to scale',
    icon: 'apps',
  },
  {
    id: 'cloud-deployment',
    title: 'Cloud Deployment',
    description: 'Fast, reliable hosting',
    icon: 'cloud',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Website & Web App Development',
    description: 'Fast, responsive web platforms engineered for daily business operations.',
    icon: 'globe',
  },
  {
    id: 'mobile-development',
    title: 'Mobile App Development (Android/iOS)',
    description: 'Native and cross-platform mobile apps built for smooth performance.',
    icon: 'smartphone',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Clear, structured interfaces designed for effortless customer adoption.',
    icon: 'layout',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description: 'Tailored internal tools and business software aligned with your workflow.',
    icon: 'code',
  },
  {
    id: 'it-consulting',
    title: 'IT Consulting',
    description: 'Practical architecture guidance, system planning, and technical direction.',
    icon: 'compass',
  },
  {
    id: 'cloud-deployment',
    title: 'Cloud Deployment & Hosting Setup',
    description: 'Dependable server configuration, deployment pipelines, and uptime setup.',
    icon: 'cloud',
  },
  {
    id: 'maintenance-support',
    title: 'Project Maintenance & Support',
    description: 'Ongoing updates, security patches, and dependable technical assistance.',
    icon: 'wrench',
  },
  {
    id: 'blockchain-solutions',
    title: 'Blockchain Solutions',
    description: 'End-to-end decentralized architecture built with security as the baseline.',
    icon: 'blocks',
    featured: true,
    highlights: ['Smart Contracts', 'DApps', 'Tokens', 'Web3 Integration'],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Discover',
    description: 'We review your business goals, technical requirements, and project scope.',
  },
  {
    stepNumber: '02',
    title: 'Plan',
    description: 'We map architecture, milestones, and clear deliverables before coding starts.',
  },
  {
    stepNumber: '03',
    title: 'Build',
    description: 'We develop, test, and refine each module with regular progress updates.',
  },
  {
    stepNumber: '04',
    title: 'Support',
    description: 'We deploy smoothly and stay available for ongoing maintenance and growth.',
  },
];

export const TRUST_POINTS: TrustPoint[] = [
  { id: 'communication', label: 'Transparent Communication' },
  { id: 'security', label: 'Secure & Scalable' },
  { id: 'response', label: 'Fast Response' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-services',
    question: 'What services do you offer?',
    answer:
      'We build websites, mobile apps, custom software, UI/UX design, cloud setups, and blockchain solutions including smart contracts, DApps, tokens, and Web3 integrations.',
  },
  {
    id: 'faq-timeline',
    question: 'How long does a typical project take?',
    answer:
      'Timelines depend on scope and complexity, from a few weeks for focused websites to a few months for custom software or blockchain platforms.',
  },
  {
    id: 'faq-pricing',
    question: 'How does pricing work?',
    answer:
      'We provide clear fixed-scope or milestone-based quotes after an initial consultation, with no hidden fees or surprise charges.',
  },
  {
    id: 'faq-start',
    question: 'How do we get started?',
    answer:
      'Send us a message through the contact form or reach out on WhatsApp to schedule your free consultation and discuss your requirements.',
  },
];
