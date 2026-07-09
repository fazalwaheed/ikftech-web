import CTASection from '@/components/CTASection';
import Reveal from '@/components/Reveal';

const categories = [
  {
    title: 'AI & Automation',
    items: [
      'Custom AI Models',
      'AI Agents & AI Apps',
      'Generative AI',
      'Workflow Automation',
      'AI Integration',
      'Computer Vision',
      'AI Security',
      'Data Analytics',
    ],
  },
  {
    title: 'Product Design',
    items: [
      'Brand Identity & Strategy',
      'UI/UX Design',
      'Design Systems',
      'Product Prototyping',
      'Motion & Interaction Design',
    ],
  },
  {
    title: 'Engineering',
    items: [
      'Web Development',
      'Mobile & Cross-Platform Apps',
      'Backend & API Development',
      'Cloud Infrastructure',
      'IoT Application Development',
      'E-commerce Platforms',
    ],
  },
  {
    title: 'Quality & Delivery',
    items: [
      'Manual & Automated Testing',
      'AI-Assisted Test Generation',
      'Performance Testing',
      'CI/CD & DevOps',
      'Codebase Health Monitoring',
    ],
  },
  {
    title: 'Enterprise Transformation',
    items: [
      'Legacy System Modernization',
      'Digital Transformation Strategy',
      'Supply Chain Management Systems',
      'Workflow Digitization',
      'Command & Control Systems',
    ],
  },
  {
    title: 'Conversational AI',
    items: [
      'LLM Prompt Design',
      'Domain-Specific Prompt Libraries',
      'Prompt Optimization',
      'Conversational AI & Chat UX',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden section-pad gradient-hero">
        <div className="grain-overlay" />
        <div
          aria-hidden
          className="absolute -top-16 right-[10%] h-64 w-64 rounded-full bg-brand-blue/25 blur-3xl animate-blob"
        />
        <div className="container-x relative text-center">
          <Reveal>
            <span className="eyebrow border-white/15 bg-white/5 text-white">
              Services
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 text-4xl font-bold text-white lg:text-5xl">
              One team. Every capability your product needs.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-2xl text-white/60">
              Strategy, design, AI, and engineering under one roof — so nothing
              gets lost in translation between teams.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <Reveal key={cat.title} delay={(i % 3) * 0.1}>
              <div className="card h-full transition hover:-translate-y-1 hover:border-brand-blue/40">
                <h3 className="text-lg font-semibold text-brand-black">
                  {cat.title}
                </h3>
                <ul className="mt-4 space-y-2.5 border-t border-brand-line pt-4">
                  {cat.items.map((it) => (
                    <li
                      key={it}
                      className="text-sm text-brand-ink/60 transition hover:text-brand-blue"
                    >
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
