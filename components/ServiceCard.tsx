import { ArrowUpRight, LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
}

export default function ServiceCard({ icon: Icon, title, description, items }: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-brand-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40 hover:shadow-blue-glow">
      {/* Hover glow bg */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-mist text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all duration-300">
            <Icon size={20} />
          </span>
          <ArrowUpRight
            size={18}
            className="text-brand-ink/20 group-hover:text-brand-blue group-hover:rotate-0 transition-all duration-300 rotate-0"
          />
        </div>

        <h3 className="mt-4 text-base font-bold text-brand-black group-hover:text-brand-blue transition-colors">
          {title}
        </h3>
        <p className="mt-2 text-sm text-brand-ink/60 leading-relaxed">{description}</p>

        <ul className="mt-5 space-y-1.5">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2 text-xs text-brand-ink/50">
              <span className="h-1 w-1 shrink-0 rounded-full bg-brand-blue" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
