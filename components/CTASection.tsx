import Link from 'next/link';
import { ArrowUpRight, Calendar } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function CTASection() {
  return (
    <section className="relative overflow-hidden section-pad gradient-hero">
      <div className="grain-overlay" />
      <div
        aria-hidden
        className="absolute -bottom-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-brand-blue/20 blur-3xl animate-blob"
      />
      <div
        aria-hidden
        className="absolute top-0 right-[10%] h-60 w-60 rounded-full bg-brand-blue/10 blur-3xl animate-blob"
        style={{ animationDelay: '4s' }}
      />
      <div className="container-x relative flex flex-col items-center gap-6 text-center">
        <Reveal>
          <span className="eyebrow-dark">Let&apos;s build</span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="max-w-3xl text-3xl font-bold text-white lg:text-5xl">
            Tell us what you&apos;re building —{' '}
            <span className="text-brand-blue">we&apos;ll take it from there.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="max-w-xl text-white/60">
            Partner with an AI-enabled engineering team that delivers real products with real accountability — from first sprint to enterprise scale. We respond within 48 hours.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            <Link href="/contact" className="btn-blue flex items-center gap-2">
              <Calendar size={16} />
              Book a free call
            </Link>
            <Link href="/case-studies" className="btn-outline-white">
              See our work <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>

        {/* Social proof line */}
        <Reveal delay={0.4}>
          <p className="text-xs text-white/30">
            Trusted by 50+ enterprises across Pakistan, UAE, UK & USA
          </p>
        </Reveal>
      </div>
    </section>
  );
}
