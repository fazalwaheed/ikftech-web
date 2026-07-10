'use client';

import Reveal from '@/components/Reveal';

const industries = [
  {
    title: 'Web 3',
    subcategories: ['dApps', 'DeFi', 'Play2Earn', 'IoT'],
  },
  {
    title: 'AI & ML',
    subcategories: ['AI Marketing', 'HR & AI', 'Crypto AI', 'Education AI'],
  },
  {
    title: 'SaaS',
    subcategories: ['CRM', 'HR', 'AI', 'ERP', 'Automation tools'],
  },
  {
    title: 'Fintech',
    subcategories: ['Banking', 'Trading', 'Exchanges', 'IoT'],
  },
  {
    title: 'Healthcare',
    subcategories: ['Mental health', 'Wellness', 'Insurance', 'Fitness'],
  },
  {
    title: 'E-commerce',
    subcategories: ['Retail', 'Marketplace', 'Logistics', 'Analytics'],
  },
];

export default function IndustriesSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-black via-blue-950/20 to-brand-black py-20 lg:py-32">
      <div className="grain-overlay opacity-20" />

      {/* Background gradient orbs */}
      <div
        aria-hidden
        className="absolute -top-96 right-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-96 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl"
      />

      <div className="container-x relative">
        <Reveal>
          <h2 className="text-5xl font-bold lg:text-6xl">
            <span className="text-white">Our experience</span>
            <br />
            <span className="text-white">matches </span>
            <span className="italic text-cyan-400">your market</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-6 max-w-2xl">
          <p className="text-lg text-white/60">
            Zylo product designers craft custom solutions that balance your business value with seamless user experience. Only proven industry methods that work.
          </p>
        </Reveal>

        {/* Industries Grid */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Reveal key={industry.title} delay={index * 0.05}>
              <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:bg-white/15 hover:border-white/30 cursor-pointer">
                <div className="p-6 lg:p-8">
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white transition-colors group-hover:text-white/90">
                    {industry.title}
                  </h3>

                  {/* Subcategories - appear on hover */}
                  <div className="mt-6 flex flex-wrap gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {industry.subcategories.map((subcat) => (
                      <span
                        key={subcat}
                        className="rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm"
                      >
                        {subcat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover background gradient */}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
