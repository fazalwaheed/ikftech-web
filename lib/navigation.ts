import {
  Rocket, TrendingUp, Briefcase, Shield, Bot, Sparkles, Database, Layers,
  PenTool, Code2, Cloud, Lock, Puzzle, BarChart3, Info, Compass, Zap,
  Users, BookOpen, FileText, Newspaper, Cpu, Globe, Smartphone,
  Settings, GitBranch, Wand2, ShieldCheck, Package, Building2,
  FlaskConical, Network, Workflow, BrainCircuit, LineChart, Search,
} from 'lucide-react';

export type MenuItem = {
  label: string;
  href: string;
  description?: string;
  icon?: any;
  badge?: string;
  children?: { label: string; href: string }[];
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
    description: 'Full-stack AI-first digital delivery for modern businesses',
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
        { label: 'AI Agents & Apps', href: '/services/ai-agents-apps', description: 'Autonomous LLM-powered workflows', icon: Bot, badge: 'HOT' },
        { label: 'Generative AI', href: '/services/generative-ai', description: 'Custom GenAI products & tools', icon: Sparkles, badge: 'NEW' },
        { label: 'Workflow Automation', href: '/services/workflow-automation', description: 'AI-driven process automation', icon: Zap },
        { label: 'Machine Learning', href: '/services/machine-learning', description: 'Predictive models & ML pipelines', icon: BrainCircuit },
        { label: 'Computer Vision', href: '/services/computer-vision', description: 'Image recognition & visual AI', icon: Search },
        { label: 'Data Analytics & AI', href: '/services/data-analytics', description: 'BI dashboards & predictive insights', icon: LineChart },
      ],
    },
    {
      title: 'Design',
      items: [
        { label: 'Brand Identity', href: '/services/brand-identity', description: 'Logo, voice, and visual systems', icon: PenTool },
        { label: 'UI/UX Design', href: '/services/ui-ux-design', description: 'Product design that converts', icon: Layers },
        { label: 'Design Systems', href: '/services/design-systems', description: 'Scalable component libraries', icon: Puzzle },
        { label: 'Web Design', href: '/services/web-design', description: 'Conversion-focused web design', icon: Globe },
        { label: 'Prototyping', href: '/services/prototyping', description: 'High-fidelity interactive prototypes', icon: Wand2 },
      ],
    },
    {
      title: 'Engineering',
      items: [
        { label: 'Web Development', href: '/services/web-development', description: 'Fast, scalable web platforms', icon: Code2 },
        { label: 'Mobile Development', href: '/services/mobile-development', description: 'Native & cross-platform apps', icon: Smartphone },
        { label: 'MVP Development', href: '/services/mvp-development', description: 'Validate ideas in 10 days', icon: Rocket },
        { label: 'Cloud & DevOps', href: '/services/cloud-devops', description: 'CI/CD, infra, and scale', icon: Cloud },
        { label: 'Full Stack Engineering', href: '/services/full-stack', description: 'End-to-end product engineering', icon: GitBranch },
        { label: 'QA & Testing', href: '/services/qa-testing', description: 'AI-assisted automated testing', icon: ShieldCheck },
      ],
    },
    {
      title: 'Enterprise',
      items: [
        { label: 'Digital Transformation', href: '/services/digital-transformation', description: 'Enterprise-wide modernization', icon: Network },
        { label: 'Legacy Modernization', href: '/services/legacy-modernization', description: 'System replatforming & migration', icon: Settings },
        { label: 'Staff Augmentation', href: '/services/staff-augmentation', description: 'Dedicated senior engineers', icon: Users },
        { label: 'IT Project Management', href: '/services/it-project-management', description: 'Agile delivery & governance', icon: Briefcase },
        { label: 'Blockchain Development', href: '/services/blockchain', description: 'Web3, DeFi & smart contracts', icon: Package },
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
      '25+ Industries Covered',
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
        { label: 'Fintech & Banking', href: '/industries/fintech-banking', description: 'Payments, exchanges, wealth mgmt', icon: TrendingUp },
        { label: 'Healthcare & Wellness', href: '/industries/healthcare-wellness', description: 'Mental health, insurance, telemedicine', icon: Shield },
        { label: 'SaaS & Enterprise', href: '/industries/saas-enterprise', description: 'CRM, HR, AI, ERP, automation', icon: Briefcase },
        { label: 'E-commerce & Retail', href: '/industries/ecommerce-retail', description: 'Storefronts, inventory, growth', icon: BarChart3 },
        { label: 'Logistics & Supply Chain', href: '/industries/logistics-supply-chain', description: 'Tracking, routing, fleet systems', icon: Layers },
        { label: 'Web3 & Blockchain', href: '/industries/web3-blockchain', description: 'DeFi, DEX, NFT, Smart Contracts', icon: Rocket },
        { label: 'Education & EdTech', href: '/industries/education', description: 'Learning platforms & AI tutors', icon: BookOpen },
        { label: 'Real Estate', href: '/industries/real-estate', description: 'PropTech & property platforms', icon: Building2 },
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
        { label: 'Case Studies', href: '/case-studies', description: 'Real projects, real results — see what we have built', icon: FlaskConical },
        { label: 'Newsroom', href: '/newsroom', description: 'Latest news, press releases, and company announcements', icon: Newspaper },
      ],
    },
  ],
};

export const allMenus = [servicesMenu, industriesMenu, companyMenu, resourcesMenu];
