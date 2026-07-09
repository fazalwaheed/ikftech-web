import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';

const industries = [
  { name: 'Fintech', desc: 'Secure, compliant platforms for payments, lending, and banking.' },
  { name: 'Healthcare', desc: 'HIPAA-aware systems for care delivery, records, and telehealth.' },
  { name: 'E-commerce & Retail', desc: 'High-conversion storefronts and inventory-driven backends.' },
  { name: 'Logistics & Supply Chain', desc: 'Real-time tracking, routing, and fleet management systems.' },
  { name: 'Real Estate', desc: 'Listing platforms, CRMs, and property management tools.' },
  { name: 'SaaS', desc: 'Multi-tenant architecture built to scale from launch to enterprise.' },
  { name: 'Web3', desc: 'Decentralized apps, wallets, and on-chain infrastructure.' },
  { name: 'Education', desc: 'Learning platforms, LMS integrations, and student portals.' },
  { name: 'Travel & Hospitality', desc: 'Booking engines, itinerary tools, and guest experience apps.' },
  { name: 'Manufacturing', desc: 'IoT-connected production monitoring and command systems.' },
];

export default function IndustriesPage() {
  return (
    <>
      <section className="relative overflow-hidden section-pad gradient-hero">
        <div className="grain-overlay" />
        <div
          aria-hidden
          className="absolute -top-16 left-[8%] h-64 w-64 rounded-full bg-brand-blue/25 blur-3xl animate-blob"
        />
        <div className="container-x relative text-center">
          <Reveal>
            <span className="eyebrow border-white/15 bg-white/5 text-white">
              Industries
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
              Domain expertise, not just code.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-white/60">
              Proven delivery patterns across fintech, healthcare, retail,
              logistics, and more — each adapted for the compliance and
              complexity of that domain.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 3) * 0.1}>
              <div className="card h-full transition hover:-translate-y-1 hover:border-brand-blue/40">
                <h3 className="text-lg font-semibold text-brand-black">
                  {ind.name}
                </h3>
                <p className="mt-2 text-sm text-brand-ink/60">{ind.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
