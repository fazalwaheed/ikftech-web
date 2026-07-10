'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const slides = [
  {
    id: 1,
    tags: ['Data Science', 'Web Development', 'UI/UX Design', 'AI PoC & MVP'],
    heading: 'Turn AI into measurable growth',
    description: 'From automation to intelligent systems, we help you increase efficiency, reduce manual work, and scale faster.',
    cta: "Let's connect",
    ctaHref: '/contact',
    bgGradient: 'from-slate-900 via-purple-900/20 to-slate-900',
    accentColor: 'text-purple-400',
  },
  {
    id: 2,
    tags: ['GenAI Consulting', 'AI Agents', 'Machine Learning', 'AI PoC & MVP'],
    heading: 'Lower costs. Real impact. 10x performance.',
    description: 'See how we help businesses scale AI systems, improve speed, and save thousands in operational costs.',
    cta: 'See our work in AI',
    ctaHref: '/case-studies',
    bgGradient: 'from-slate-900 via-blue-900/20 to-slate-900',
    accentColor: 'text-blue-400',
  },
  {
    id: 3,
    tags: ['Intelligent Automation', 'MLOps & AI Infrastructure', 'Data Engineering', 'AI Agents'],
    heading: 'Make AI work for your business.',
    description: 'From automation to intelligent systems, we design and build AI solutions that deliver faster insights and measurable growth.',
    cta: "Let's connect",
    ctaHref: '/contact',
    bgGradient: 'from-blue-50 via-purple-50/40 to-blue-50',
    textColor: 'text-slate-900',
    descColor: 'text-slate-600',
  },
];

const companies = [
  { name: 'WordPress', opacity: 'opacity-40' },
  { name: 'Newnew', opacity: 'opacity-40' },
  { name: 'Interprefy', opacity: 'opacity-40' },
  { name: 'Players Health', opacity: 'opacity-40' },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(interval);
  }, [autoPlay]);

  const goToSlide = (index: number) => {
    setCurrent(index);
    setAutoPlay(false);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
    setAutoPlay(false);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    setAutoPlay(false);
  };

  const slide = slides[current];
  const isLightBg = slide.id === 3;

  return (
    <section
      className={`relative overflow-hidden min-h-screen flex items-center transition-all duration-700 ease-in-out bg-gradient-to-br ${slide.bgGradient}`}
    >
      {/* Animated gradient orbs */}
      {!isLightBg && (
        <>
          <div
            aria-hidden
            className="absolute -top-40 right-[10%] h-96 w-96 rounded-full bg-brand-blue/15 blur-3xl animate-blob"
          />
          <div
            aria-hidden
            className="absolute -bottom-40 left-[5%] h-80 w-80 rounded-full bg-brand-teal/10 blur-3xl animate-blob"
            style={{ animationDelay: '2s' }}
          />
        </>
      )}

      <div className="container-x relative w-full">
        <div className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-center">
          {/* Left Content */}
          <div className="w-full lg:w-1/2">
            {/* Indicator Dots */}
            <Reveal>
              <div className="mb-8 flex gap-1.5">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      index === current ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </Reveal>

            {/* Tags */}
            <Reveal delay={0.1}>
              <div className="flex flex-wrap gap-2 mb-8">
                {slide.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Heading */}
            <Reveal delay={0.2}>
              <h1
                className={`text-5xl font-bold leading-[1.1] lg:text-6xl xl:text-7xl ${
                  isLightBg ? slide.textColor : 'text-white'
                }`}
              >
                {slide.heading}
              </h1>
            </Reveal>

            {/* Description */}
            <Reveal delay={0.3}>
              <p
                className={`mt-6 max-w-xl text-lg leading-relaxed ${
                  isLightBg ? slide.descColor : 'text-white/70'
                }`}
              >
                {slide.description}
              </p>
            </Reveal>

            {/* CTA Button */}
            <Reveal delay={0.4}>
              <Link
                href={slide.ctaHref}
                className={`mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 font-semibold transition-all duration-300 ${
                  isLightBg
                    ? 'border border-slate-900/20 bg-slate-900 text-white hover:bg-slate-800'
                    : 'border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
                }`}
              >
                {slide.cta}
              </Link>
            </Reveal>
          </div>

          {/* Right Navigation + Company Logos */}
          <div className="w-full lg:w-1/2 flex flex-col items-center justify-between h-96">
            {/* Navigation Arrows */}
            <div className="flex gap-4">
              <button
                onClick={prevSlide}
                onMouseEnter={() => setAutoPlay(false)}
                onMouseLeave={() => setAutoPlay(true)}
                className="group rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} className="group-hover:-translate-x-1 transition" />
              </button>
              <button
                onClick={nextSlide}
                onMouseEnter={() => setAutoPlay(false)}
                onMouseLeave={() => setAutoPlay(true)}
                className="group rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
                aria-label="Next slide"
              >
                <ChevronRight size={20} className="group-hover:translate-x-1 transition" />
              </button>
            </div>

            {/* Company Logos */}
            <Reveal delay={0.5} className="flex items-center justify-center gap-8 flex-wrap">
              {companies.map((company) => (
                <div key={company.name} className={`text-white/30 ${company.opacity}`}>
                  <span className="text-sm font-medium">{company.name}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-1 text-white/40 text-sm">
        <span className="font-semibold">0{current + 1}</span>
        <span>/</span>
        <span>0{slides.length}</span>
      </div>
    </section>
  );
}
