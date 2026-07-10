import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  slug: string;
  name: string;
  description: string;
  category: string;
  type: string;
  flag: string;
  color?: string;
}

export default function ProjectCard({ slug, name, description, category, type, flag, color = '#1450FF' }: ProjectCardProps) {
  return (
    <Link
      href={`/case-studies/${slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/8 bg-brand-black/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40"
    >
      {/* Color accent bar */}
      <div
        className="absolute top-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
        style={{ backgroundColor: color }}
      />

      {/* Tags row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="tag-blue">{category}</span>
          <span className="tag">{type}</span>
        </div>
        <span className="text-xl" title="Country">{flag}</span>
      </div>

      {/* Content */}
      <div className="mt-6 flex-1">
        <h3 className="text-xl font-bold text-white group-hover:text-brand-blue transition-colors">
          {name}
        </h3>
        <p className="mt-2 text-sm text-white/50 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Arrow CTA */}
      <div className="mt-6 flex items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-white/40 group-hover:text-brand-blue transition-colors">
          View case study
        </span>
        <ArrowUpRight
          size={16}
          className="text-white/30 group-hover:text-brand-blue group-hover:rotate-0 transition-all duration-300 -rotate-45"
        />
      </div>
    </Link>
  );
}
