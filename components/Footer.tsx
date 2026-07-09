import Link from 'next/link';
import { Linkedin, Instagram, Facebook, Youtube } from 'lucide-react';

const columns = [
  {
    title: 'Services',
    links: [
      'AI Agents & Automation',
      'Product Engineering',
      'UI/UX & Branding',
      'Web & Mobile Development',
      'QA & DevOps',
      'MVP Development',
    ],
  },
  {
    title: 'Industries',
    links: [
      'Fintech',
      'Healthcare',
      'E-commerce & Retail',
      'Logistics & Supply Chain',
      'SaaS',
      'Real Estate',
    ],
  },
  {
    title: 'Company',
    links: ['About Us', 'Case Studies', 'Careers', 'Blog', 'Contact'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-16 w-20 items-center justify-center rounded-lg bg-brand-blue text-white font-bold">
              IKFTECH
            </span>
            <span className="text-lg font-bold">IKFTECH</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-white/60">
            AI-first digital engineering and automation partner — unifying
            strategy, design, and scalable software delivery for enterprises
            and fast-moving product teams.
          </p>
          <div className="mt-6 flex gap-4 text-white/60">
            <Linkedin size={18} className="hover:text-brand-blue" />
            <Instagram size={18} className="hover:text-brand-blue" />
            <Facebook size={18} className="hover:text-brand-blue" />
            <Youtube size={18} className="hover:text-brand-blue" />
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-white">{col.title}</h4>
            <ul className="mt-4 space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <span className="text-sm text-white/60 transition hover:text-brand-blue cursor-pointer">
                    {l}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 text-xs text-white/50 lg:flex-row">
          <p>© {new Date().getFullYear()} IKFTECH. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Pakistan</span>
            <span>UAE</span>
            <span>UK</span>
            <span>USA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
