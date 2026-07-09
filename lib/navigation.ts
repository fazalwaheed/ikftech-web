import {
  Rocket, TrendingUp, Briefcase, Shield, Bot, Sparkles, Database, Layers,
  PenTool, Code2, Cloud, Lock, Puzzle, BarChart3, Info, Compass, Zap,
  Users, BookOpen, FileText, Newspaper,
} from 'lucide-react';

export type MenuItem = {
  label: string;
  href: string;
  description?: string;
  icon?: any;
  badge?: string;
};

export type MenuColumn = {
  title: string;
  items: MenuItem[];
};

export type MegaMenuConfig = {
  key: string;
  label: string;
  eyebrow: string;
  sidebar?: { title: string; description: string; bullets: string[] };
  columns: MenuColumn[];
  viewAllHref: string;
  viewAllLabel: string;
};

export const servicesMenu: MegaMenuConfig = {
  key: 'services',
  label: 'Services',
  eyebrow: 'Our expertise',
  sidebar: {
    title: 'Service Solutions',
    description: 'Full-stack digital delivery for modern businesses',
    bullets: [
      '40+ Services Offered',
      '50+ Clients Served',
      'Senior-Led Delivery',
      'AI-Augmented Workflows',
      'Award-Winning Work',
      'Fixed & Flexible Pricing',
    ],
  },
  viewAllHref: '/services',
  viewAllLabel: 'View all services',
  columns: [
    {
      title: 'AI & Automation',
      items: [
        { label: 'AI Agents & Apps', href: '/services/ai-agents-apps', description: 'Autonomous LLM-powered workflows', icon: Bot },
        { label: 'Generative AI', href: '/services/generative-ai', description: 'Custom GenAI products & tools', icon: Sparkles, badge: 'NEW' },
        { label: 'Workflow Automation', href: '/services/workflow-automation', description: 'AI-driven process automation', icon: Zap },
        { label: 'Machine Learning Solutions', href: '/services/machine-learning', description: 'Predictive models & ML pipelines', icon: Database },
      ],
    },
    {
      title: 'Design',
      items: [
        { label: 'Brand Identity', href: '/services/brand-identity', description: 'Logo, voice, and visual systems', icon: PenTool },
        { label: 'UI/UX Design', href: '/services/ui-ux-design', description: 'Product design that converts', icon: Layers },
        { label: 'Design Systems', href: '/services/design-systems', description: 'Scalable component libraries', icon: Puzzle },
      ],
    },
    {
      title: 'Engineering',
      items: [
        { label: 'Web Development', href: '/services/web-development', description: 'Fast, scalable web platforms', icon: Code2 },
        { label: 'Mobile Development', href: '/services/mobile-development', description: 'Native & cross-platform apps', icon: Cloud },
        { label: 'MVP Development', href: '/services/mvp-development', description: 'Validate ideas fast', icon: Rocket },
        { label: 'Cloud & DevOps', href: '/services/cloud-devops', description: 'CI/CD, infra, and scale', icon: Shield },
      ],
    },
  ],
};

export const industriesMenu: MegaMenuConfig = {
  key: 'industries',
  label: 'Industries',
  eyebrow: 'Industries we serve',
  sidebar: {
    title: 'Industry Solutions',
    description: 'Tailored digital solutions for modern businesses',
    bullets: [
      '10+ Industries Covered',
      '200+ Successful Projects',
      'Global Client Base',
      'Industry Experts',
      'Award-Winning Work',
      'Strategic Partnerships',
    ],
  },
  viewAllHref: '/industries',
  viewAllLabel: 'View all industries',
  columns: [
    {
      title: 'Industries',
      items: [
        { label: 'Web3 & Blockchain', href: '/industries/web3-blockchain', description: 'DeFi, DEX, NFT, Smart Contracts', icon: Rocket },
        { label: 'Fintech & Banking', href: '/industries/fintech-banking', description: 'Payments, exchanges, wealth mgmt', icon: TrendingUp },
        { label: 'SaaS & Enterprise', href: '/industries/saas-enterprise', description: 'CRM, HR, AI, ERP, automation', icon: Briefcase },
        { label: 'Healthcare & Wellness', href: '/industries/healthcare-wellness', description: 'Mental health, insurance, telemedicine', icon: Shield },
        { label: 'E-commerce & Retail', href: '/industries/ecommerce-retail', description: 'Storefronts, inventory, growth', icon: BarChart3 },
        { label: 'Logistics & Supply Chain', href: '/industries/logistics-supply-chain', description: 'Tracking, routing, fleet systems', icon: Layers },
      ],
    },
  ],
};

export const companyMenu: MegaMenuConfig = {
  key: 'company',
  label: 'Company',
  eyebrow: 'Company',
  viewAllHref: '/about',
  viewAllLabel: 'View all company pages',
  columns: [
    {
      title: 'Company',
      items: [
        { label: 'About Us', href: '/about', description: 'Who we are, our mission, and how we make a difference', icon: Info },
        { label: 'How We Work', href: '/how-we-work', description: 'Our methodology for delivering reliable, future-proof software', icon: Compass },
        { label: 'AI-First Company', href: '/ai-first', description: 'Our approach to building intelligent, scalable solutions', icon: Sparkles, badge: 'NEW' },
        { label: 'Careers', href: '/careers', description: 'Join our global team — open roles across engineering, design, and more', icon: Users },
      ],
    },
  ],
};

export const resourcesMenu: MegaMenuConfig = {
  key: 'resources',
  label: 'Resources',
  eyebrow: 'Resources',
  viewAllHref: '/blog',
  viewAllLabel: 'View all resources',
  columns: [
    {
      title: 'Resources',
      items: [
        { label: 'Blog', href: '/blog', description: 'Insights on AI, engineering, and building systems that last', icon: BookOpen },
        { label: 'White Papers & eBooks', href: '/resources/whitepapers', description: 'In-depth guides on AI strategy, cloud optimization, and digital transformation', icon: FileText },
        { label: 'Newsroom', href: '/newsroom', description: 'Latest news, press releases, and company announcements', icon: Newspaper },
      ],
    },
  ],
};

export const allMenus = [servicesMenu, industriesMenu, companyMenu, resourcesMenu];
