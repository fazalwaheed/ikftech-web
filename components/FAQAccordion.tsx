'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import Reveal from '@/components/Reveal';

const faqs = [
  {
    q: 'What does IKFTECH do?',
    a: 'IKFTECH is an AI-first digital engineering company that helps businesses design, build, and scale websites, web and mobile applications, DevOps infrastructure, and AI solutions. Our core services include AI development, custom software engineering, UX/UI design, QA, project management, staff augmentation, and digital transformation. We function as a software engineering partner, taking full accountability from initial concept through to production.',
  },
  {
    q: 'Is IKFTECH a good fit for startups and enterprise companies?',
    a: 'Yes. We work with both startups and enterprise teams, depending on your delivery goals and timelines. Startups typically engage us for fast MVPs, product launches, and flexible team extension. Enterprise clients typically engage us for scalable architecture, AI integration, modernization programs, and long-term delivery support.',
  },
  {
    q: 'Does IKFTECH only build new products?',
    a: 'No. We also improve existing platforms, modernize outdated systems, automate workflows, add AI features, improve UX, strengthen QA, and support ongoing development. Many clients come to us when their current product needs better speed, scale, or stability.',
  },
  {
    q: 'Where does IKFTECH operate and provide services?',
    a: 'We are a global digital solutions partner serving clients across the UAE, USA, UK, Europe, and Asia. Our distributed delivery model supports teams across time zones with consistent communication and execution quality.',
  },
  {
    q: 'What happens after we book a strategy call?',
    a: 'We start by understanding your goals, current challenges, timeline, and technical needs. Then we recommend the right engagement model, team structure, and delivery roadmap — so you know what to build, how long it will take, and what resources are needed before starting.',
  },
  {
    q: 'How does the AI-first delivery model work?',
    a: 'Every project at IKFTECH is delivered by AI-augmented teams. Our engineers use AI tooling to accelerate code review, testing, documentation, and iteration — cutting delivery timelines by up to 80% without compromising quality. AI is embedded into our process, not bolted on.',
  },
];

export default function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section-pad">
      <div className="container-x">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-4 text-3xl font-bold text-brand-black lg:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-brand-ink/60">
            Everything you need to know before we start building together.
          </p>
        </Reveal>

        <div className="mt-12 max-w-3xl mx-auto divide-y divide-brand-line">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className="py-5">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-start justify-between gap-4 text-left"
                >
                  <span className="text-base font-semibold text-brand-black">{faq.q}</span>
                  <span className="mt-0.5 shrink-0 flex h-6 w-6 items-center justify-center rounded-full border border-brand-line text-brand-blue">
                    {open === i ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-sm leading-relaxed text-brand-ink/60 pr-8">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
