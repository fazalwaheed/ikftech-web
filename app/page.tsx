import Link from 'next/link';
import {
  ArrowUpRight,
  Bot,
  PenTool,
  Code2,
  ShieldCheck,
  Workflow,
  Rocket,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import Marquee from '@/components/Marquee';
import AnimatedCounter from '@/components/AnimatedCounter';
import ServiceCard from '@/components/ServiceCard';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';
import HeroCarousel from '@/components/HeroCarousel';
import CaseStudiesCarousel from '@/components/CaseStudiesCarousel';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import IndustriesSection from '@/components/IndustriesSection';

const services = [
  {
    icon: Bot,
    title: 'AI agents & automation',
    description:
      'Launch AI copilots, process automation, and intelligent workflows that remove operational friction at scale.',
    items: ['AI agents & apps', 'Workflow automation', 'Generative AI', 'System integration'],
  },
  {
    icon: PenTool,
    title: 'Strategy, design & product',
    description:
      'Create clear product direction and polished experiences that turn complex ideas into intuitive digital products.',
    items: ['Brand identity', 'Product design', 'Design systems', 'Rapid prototyping'],
  },
  {
    icon: Code2,
    title: 'Product engineering',
    description:
      'Build fast, reliable web and mobile products with senior delivery teams that own the roadmap from concept to launch.',
    items: ['Web development', 'Mobile apps', 'API & backend', 'Cloud infrastructure'],
  },
  {
    icon: Workflow,
    title: 'Enterprise transformation',
    description:
      'Modernize legacy operations with compliant, scalable systems that improve speed, visibility, and control.',
    items: ['Legacy modernization', 'Workflow digitization', 'Automation strategy', 'Team enablement'],
  },
  {
    icon: ShieldCheck,
    title: 'Quality, security & delivery',
    description:
      'Ship with confidence through AI-assisted QA, DevOps, security reviews, and release discipline.',
    items: ['Automated testing', 'Performance tuning', 'CI/CD', 'Security hardening'],
  },
  {
    icon: Rocket,
    title: 'MVP & growth sprints',
    description:
      'Move from idea to validated product in weeks, then expand with a team that knows how to grow responsibly.',
    items: ['Rapid prototyping', 'Fixed-scope MVPs', 'Post-launch scale', 'Growth roadmaps'],
  },
];

const stats = [
  { value: 85, suffix: '%', label: 'Operational efficiency gains' },
  { value: 3, suffix: '×', label: 'Faster product delivery' },
  { value: 40, suffix: '%', label: 'Manual work removed' },
  { value: 50, suffix: '+', label: 'Products launched and scaled' },
];

const sectors = [
  'Fintech',
  'Healthcare',
  'Education',
  'SaaS',
  'E-commerce',
  'Logistics',
  'Real estate',
  'Web3',
];

const featuredWork = [
  {
    title: 'AI-powered learning platform',
    description:
      'A scalable product experience for a training brand that needed tailored AI workflows, smarter onboarding, and measurable engagement.',
    tags: ['AI systems', 'Product design', 'Growth enablement'],
  },
  {
    title: 'Enterprise automation suite',
    description:
      'A multi-team operating layer that connected internal tools, reduced handoffs, and gave leadership a real-time view of operations.',
    tags: ['Workflow automation', 'Analytics', 'Enterprise delivery'],
  },
];

const insights = [
  {
    title: 'Why application maintenance matters as much as development',
    meta: 'Strategy • 5 min read',
  },
  {
    title: 'Enterprise software scalability: the playbook for growth',
    meta: 'Engineering • 6 min read',
  },
  {
    title: 'How AI-native teams cut delivery timelines without cutting quality',
    meta: 'Operations • 4 min read',
  },
];

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      <Marquee />

      {/* IMPACT STATS — inspired by reference with company badges */}
      <section className="relative overflow-hidden section-pad gradient-hero">
        <div className="grain-overlay opacity-30" />
        <div
          aria-hidden
          className="absolute top-0 right-[15%] h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl animate-blob"
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-[10%] h-64 w-64 rounded-full bg-brand-teal/10 blur-3xl animate-blob"
          style={{ animationDelay: '2s' }}
        />

        <div className="container-x relative">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Stat 1: Efficiency */}
            <Reveal className="flex flex-col items-center text-center">
              <div className="mb-8 flex items-center justify-center gap-2">
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  WordPress
                </span>
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  Galaxy
                </span>
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  Flair
                </span>
              </div>
              <p className="font-display text-6xl font-bold text-white lg:text-7xl">
                +<AnimatedCounter value={85} suffix="%" />
              </p>
              <h3 className="mt-4 text-lg font-semibold text-white">Operational Efficiency Increase</h3>
              <p className="mt-3 text-sm text-white/60">
                Automation systems that eliminate operational friction
              </p>
            </Reveal>

            {/* Stat 2: Deployment Speed */}
            <Reveal delay={0.1} className="flex flex-col items-center text-center">
              <div className="mb-8 flex items-center justify-center gap-2">
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  GT Protocol
                </span>
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  Mojo CX
                </span>
                <span className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
                  Myso Finance
                </span>
              </div>
              <p className="font-display text-6xl font-bold text-white lg:text-7xl">
                <AnimatedCounter value={3} suffix="×" />
              </p>
              <h3 className="mt-4 text-lg font-semibold text-white">Faster Product Deployment</h3>
              <p className="mt-3 text-sm text-white/60">
                Platforms engineered for scale and long-term performance
              </p>
            </Reveal>

            {/* Stat 3: Process Reduction */}
            <Reveal delay={0.2} className="flex flex-col items-center text-center">
              <div className="mb-8 flex items-center justify-center gap-3">
                <div className="flex -space-x-2">
                  <div className="h-6 w-6 rounded-full border border-white/20 bg-brand-blue/40" />
                  <div className="h-6 w-6 rounded-full border border-white/20 bg-brand-teal/40" />
                  <div className="h-6 w-6 rounded-full border border-white/20 bg-brand-blue/60" />
                </div>
                <span className="inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-bold text-white/90">
                  12K SAVED
                </span>
              </div>
              <p className="font-display text-6xl font-bold text-white lg:text-7xl">
                -<AnimatedCounter value={40} suffix="%" />
              </p>
              <h3 className="mt-4 text-lg font-semibold text-white">Manual Process Reduction</h3>
              <p className="mt-3 text-sm text-white/60">
                Smarter workflows, stronger retention, sustainable growth
              </p>
            </Reveal>
          </div>

          {/* CTA Button */}
          <Reveal delay={0.3} className="mt-16 flex justify-center">
            <Link
              href="/contact"
              className="flex items-center gap-3 rounded-full border border-white/20 bg-white px-8 py-4 font-semibold text-brand-black transition hover:border-white hover:bg-white/95"
            >
              <span>Book a Call</span>
              <ArrowUpRight size={18} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CaseStudiesCarousel />

      <section className="section-pad">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal className="max-w-2xl">
              <span className="eyebrow">Services we offer</span>
              <h2 className="mt-4 text-3xl font-bold text-brand-black lg:text-4xl">
                End-to-end support for your AI, product, and engineering roadmap.
              </h2>
              <p className="mt-4 text-brand-ink/60">
                Whether you need an AI agent, a launch-ready product, or a full transformation program, we bring senior operators and hands-on builders together in one focused team.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/services" className="btn-outline">
                Explore services <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={(i % 3) * 0.1}>
                <ServiceCard {...service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-brand-mist">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow">Featured work</span>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold text-brand-black lg:text-4xl">
              We turn ambitious ideas into products that people use and teams trust.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {featuredWork.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.1}>
                <div className="rounded-3xl border border-brand-line bg-white p-8 shadow-card">
                  <div className="h-40 rounded-2xl bg-gradient-to-br from-brand-blue/20 via-brand-teal/10 to-transparent" />
                  <h3 className="mt-6 text-2xl font-semibold text-brand-black">{item.title}</h3>
                  <p className="mt-3 text-brand-ink/60">{item.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-brand-line px-3 py-1 text-sm text-brand-ink/70">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <IndustriesSection />

      <section className="section-pad bg-brand-black">
        <div className="container-x">
          <Reveal>
            <span className="eyebrow-dark">Growth insights</span>
            <h2 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.1] text-white lg:text-5xl">
              Get real <span className="italic text-cyan-400">growth insights</span> and proven tactics for digital success
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {insights.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/10">
                  {/* Image Container */}
                  <div className="relative h-64 overflow-hidden bg-gradient-to-br from-cyan-500/20 to-blue-600/20">
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent z-10" />
                    {/* Placeholder for blog image */}
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 flex items-center justify-center">
                      <div className="text-white/30 text-center">
                        <div className="text-4xl mb-2">📊</div>
                        <div className="text-sm">Article Image</div>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative p-6 lg:p-8">
                    {/* Tags */}
                    <div className="absolute top-4 left-4 right-4 flex flex-wrap gap-2">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        {item.meta.split(' •')[0]}
                      </span>
                      {item.meta.includes('•') && (
                        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {item.meta.split(' •')[1]?.trim()}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
                      {item.title}
                    </h3>

                    {/* Read Time */}
                    <p className="mt-4 text-sm text-white/60 font-medium">
                      {item.meta.split('•')[1]?.trim() || '5 MIN READ'}
                    </p>

                    {/* Hover Link */}
                    <Link
                      href="/blog"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 opacity-0 transition-all duration-300 group-hover:opacity-100"
                    >
                      Read more <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsCarousel />
      <CTASection />
    </>
  );
}
