import Reveal from '@/components/Reveal';
import AnimatedCounter from '@/components/AnimatedCounter';

const stats = [
  { value: 85, suffix: '%', label: 'Operational Efficiency Increase', prefix: '+' },
  { value: 3, suffix: '×', label: 'Faster Product Deployment' },
  { value: 40, suffix: '%', label: 'Manual Process Reduction', prefix: '-' },
  { value: 80, suffix: '%', label: 'Faster delivery with AI workflows' },
  { value: 50, suffix: '+', label: 'Enterprise clients scaled' },
  { value: 35, suffix: '+', label: 'Engineers & AI specialists' },
];

export default function StatsBand() {
  return (
    <section className="border-y border-brand-line bg-brand-mist">
      <div className="container-x py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="text-center">
              <p className="text-2xl font-bold text-brand-black lg:text-3xl font-display">
                {s.prefix && <span className="text-brand-blue">{s.prefix}</span>}
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1 text-xs text-brand-ink/60 leading-snug">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
