import Reveal from '@/components/Reveal';

const quotes = [
  {
    quote: 'They delivered every milestone on schedule and kept communication tight throughout — that reliability was a big part of why the project succeeded.',
    author: 'VP Engineering',
    company: 'Enterprise SaaS Client',
    rating: 5,
    platform: 'Clutch',
  },
  {
    quote: 'The team understood our goals quickly and consistently proposed the right solution instead of just executing tickets. The depth of AI implementation exceeded our expectations.',
    author: 'Nick',
    company: 'Founder, Scale App',
    rating: 5,
    platform: 'Upwork',
  },
  {
    quote: 'Extremely organized, highly skilled, and genuinely thoughtful about solving hard UI/UX problems. Communication was clear, delivery was on time, and the system architecture was built exactly for our operational complexity.',
    author: 'Jimmy Hosang',
    company: 'Operations Director',
    rating: 5,
    platform: 'GoodFirms',
  },
  {
    quote: 'IKFTECH translated our operational idea into a working platform faster than expected. Their structured execution made scaling seamless. Every module felt purposeful and polished.',
    author: 'Founder',
    company: 'Posh Rides',
    rating: 5,
    platform: 'Clutch',
  },
  {
    quote: 'Their technical expertise and structured process were instrumental in turning our complex requirements into a secure, scalable system. They focused on delivery and building sustainable systems.',
    author: 'Product Lead',
    company: 'Healthcare Platform',
    rating: 5,
    platform: 'GoodFirms',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section-pad bg-brand-black">
      <div className="container-x">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-xl">
            <span className="eyebrow-dark">Client voices</span>
            <h2 className="mt-4 text-3xl font-bold text-white lg:text-4xl">
              Trusted by teams who need to move fast without breaking things.
            </h2>
          </Reveal>
          {/* Trust badges inline */}
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-3">
              {[
                { platform: 'Clutch', rating: '4.9★', color: '#E63B2E' },
                { platform: 'GoodFirms', rating: '5.0★', color: '#00B140' },
                { platform: 'Upwork', rating: 'Top Rated', color: '#14A800' },
              ].map((b) => (
                <div key={b.platform} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <p className="text-xs font-semibold" style={{ color: b.color }}>{b.platform}</p>
                  <p className="text-sm font-bold text-white">{b.rating}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.author + i} delay={i * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/8 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-blue/40">
                <div>
                  <Stars count={q.rating} />
                  <p className="mt-4 text-sm leading-relaxed text-white/70">
                    &ldquo;{q.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-white">{q.author}</p>
                    <p className="text-xs text-white/40">{q.company}</p>
                  </div>
                  <span className="text-xs font-semibold text-white/30">{q.platform}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
