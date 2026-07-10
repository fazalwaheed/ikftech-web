import { Bot, PenTool, Code2, Rocket, ShieldCheck, Workflow } from 'lucide-react';

const items = [
  {
    icon: Bot,
    tag: '01 — AI & Automation',
    title: 'We turn manual work into intelligent systems.',
    description:
      'Custom AI agents, LLM-powered workflows, and automation pipelines eliminate operational friction and scale with your business — no army of headcount required.',
    metrics: ['+85% operational efficiency', '-40% manual process reduction'],
    color: '#1450FF',
  },
  {
    icon: PenTool,
    tag: '02 — UX/UI & Branding',
    title: 'We turn complex products into simple experiences.',
    description:
      'Strategy-led design that transforms your most complicated workflows into interfaces users actually want to use. From brand identity to full design systems.',
    metrics: ['3× faster user onboarding', '60% reduction in support tickets'],
    color: '#8B5CF6',
  },
  {
    icon: Code2,
    tag: '03 — Product Engineering',
    title: 'We turn ideas into production-grade software.',
    description:
      'Full-stack web and mobile engineering built for scale. From 10-day MVP sprints to enterprise platforms handling millions of users — shipped on time, every time.',
    metrics: ['3× faster deployment', 'Enterprise-grade reliability'],
    color: '#0EA5E9',
  },
  {
    icon: Workflow,
    tag: '04 — Enterprise Transformation',
    title: 'We turn legacy systems into modern platforms.',
    description:
      'Deep modernization of complex, regulated systems. We migrate, refactor, and re-architect so your organization can move at startup speed — without the risk.',
    metrics: ['50+ enterprise clients', '12+ years of delivery'],
    color: '#F59E0B',
  },
];

export default function StickyScrollCards() {
  return (
    <section className="section-pad bg-brand-mist">
      <div className="container-x">
        <div className="mb-16 max-w-xl">
          <span className="eyebrow">What we build</span>
          <h2 className="mt-4 text-3xl font-bold text-brand-black lg:text-4xl">
            We solve the problems other agencies defer.
          </h2>
          <p className="mt-4 text-brand-ink/60">
            From AI automation to enterprise modernization — we take on the hard problems and own the outcome.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.tag}
                className="group relative overflow-hidden rounded-2xl border border-brand-line bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-glow"
              >
                {/* Left color bar */}
                <div
                  className="absolute left-0 top-0 h-full w-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ backgroundColor: item.color }}
                />

                <div className="flex items-start gap-4">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: item.color + '20', color: item.color }}
                  >
                    <Icon size={22} />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: item.color }}>
                      {item.tag}
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-brand-black">{item.title}</h3>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-brand-ink/60">{item.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.metrics.map((m) => (
                    <span key={m} className="tag-blue">{m}</span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
