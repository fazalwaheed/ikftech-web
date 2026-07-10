import Link from 'next/link';
import { Linkedin, Instagram, Facebook, Youtube, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const serviceColumns = [
  {
    title: 'AI & Automation',
    links: [
      { label: 'AI Agents & Apps', href: '/services/ai-agents-apps' },
      { label: 'Generative AI', href: '/services/generative-ai' },
      { label: 'Workflow Automation', href: '/services/workflow-automation' },
      { label: 'Machine Learning', href: '/services/machine-learning' },
      { label: 'Computer Vision', href: '/services/computer-vision' },
    ],
  },
  {
    title: 'Design',
    links: [
      { label: 'Brand Identity', href: '/services/brand-identity' },
      { label: 'UI/UX Design', href: '/services/ui-ux-design' },
      { label: 'Design Systems', href: '/services/design-systems' },
      { label: 'Web Design', href: '/services/web-design' },
      { label: 'Prototyping', href: '/services/prototyping' },
    ],
  },
  {
    title: 'Engineering',
    links: [
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Mobile Development', href: '/services/mobile-development' },
      { label: 'MVP Development', href: '/services/mvp-development' },
      { label: 'Cloud & DevOps', href: '/services/cloud-devops' },
      { label: 'Full Stack Engineering', href: '/services/full-stack' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'How We Work', href: '/how-we-work' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

const offices = [
  { flag: '🇵🇰', country: 'Pakistan', address: '2, Sector D DHA Phase 6, Lahore, Pakistan' },
  { flag: '🇦🇪', country: 'UAE', address: 'B58-107 Sharjah Research Technology & Innovation Park' },
  { flag: '🇬🇧', country: 'UK', address: 'London, United Kingdom' },
  { flag: '🇺🇸', country: 'USA', address: '1600 Broadway, Suite 1200, Denver, CO 80202' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      {/* Main footer grid */}
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="flex h-10 w-24 items-center justify-center rounded-lg bg-brand-blue text-white text-sm font-bold font-display">
                IKFTECH
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-white/50 leading-relaxed">
              AI-first digital engineering and automation partner — unifying strategy, design, and scalable software delivery for enterprises and fast-moving product teams.
            </p>

            {/* Contact info */}
            <div className="mt-6 space-y-2">
              <a href="mailto:contact@ikftech.com" className="flex items-center gap-2 text-sm text-white/50 hover:text-brand-blue transition">
                <Mail size={14} />
                contact@ikftech.com
              </a>
              <a href="tel:+971507562346" className="flex items-center gap-2 text-sm text-white/50 hover:text-brand-blue transition">
                <Phone size={14} />
                +971 50 756 2346
              </a>
            </div>

            {/* Socials */}
            <div className="mt-6 flex gap-3">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Facebook, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Youtube, href: '#' },
              ].map(({ icon: Icon, href }) => (
                <a
                  key={href + Icon.name}
                  href={href}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-white/40 transition hover:border-brand-blue hover:text-brand-blue"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Service link columns */}
          {serviceColumns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-white/40">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/60 transition hover:text-brand-blue"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Global offices */}
        <div className="mt-12 border-t border-white/8 pt-10">
          <p className="mb-6 text-xs font-bold uppercase tracking-wider text-white/30">Global Offices</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((o) => (
              <div key={o.country} className="flex items-start gap-3">
                <span className="text-xl shrink-0 mt-0.5">{o.flag}</span>
                <div>
                  <p className="text-sm font-semibold text-white">{o.country}</p>
                  <p className="mt-0.5 text-xs text-white/40 leading-snug">{o.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-5 text-xs text-white/30 lg:flex-row">
          <p>© {new Date().getFullYear()} IKFTECH. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-white transition">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
