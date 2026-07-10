import Link from 'next/link';
import { ArrowUpRight, LucideIcon } from 'lucide-react';

interface IndustryCardProps {
  icon: LucideIcon;
  name: string;
  description: string;
  href: string;
  count?: string;
}

export default function IndustryCard({ icon: Icon, name, description, href, count }: IndustryCardProps) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-2xl border border-brand-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-blue-glow"
    >
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mist text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
          <Icon size={20} />
        </span>
        {count && (
          <span className="text-xs font-semibold text-brand-ink/40">{count} projects</span>
        )}
      </div>
      <h3 className="mt-4 text-base font-bold text-brand-black group-hover:text-brand-blue transition-colors">
        {name}
      </h3>
      <p className="mt-2 text-sm text-brand-ink/60 leading-relaxed flex-1">
        {description}
      </p>
      <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-brand-blue opacity-0 group-hover:opacity-100 transition-opacity">
        Explore <ArrowUpRight size={14} className="arrow-icon" />
      </div>
    </Link>
  );
}
