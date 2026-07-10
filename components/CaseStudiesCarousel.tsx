'use client';

import { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown, Star, ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const cases = [
  {
    id: 1,
    category: 'AI',
    industry: 'Enterprise',
    region: 'GB',
    title: 'Zylo developed a curriculum-aware chatbot, proficiency evaluation system, and educator dashboard to support both structured assessment.',
    projectName: 'AI-Powered FSL Learning Platform',
    rating: 5,
    testimonial: 'The depth of AI implementation and system structure exceeded our expectations. Every module felt purposeful and polished',
    clientName: 'Product Lead',
    clientRole: 'Education Platform',
    clientImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f70a504f0?w=600&h=400&fit=crop',
  },
  {
    id: 2,
    category: 'AI',
    industry: 'Enterprise',
    region: 'GB',
    title: 'Zylo implemented lifecycle automation, structured permissions, and scalable communication layers designed for enterprise-grade environments.',
    projectName: 'Bizz Core Solution',
    rating: 5,
    testimonial: 'Communication was clear, delivery was on time, and the system architecture was built exactly for our operational complexity.',
    clientName: 'Jimmy Hosang',
    clientRole: 'Operations Director',
    clientImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
  },
  {
    id: 3,
    category: 'AI',
    industry: 'Mobility',
    region: 'GB',
    title: 'Zylo engineered a reliable matching system, optimized onboarding flows, and a performance-ready infrastructure built for rapid expansion.',
    projectName: 'Posh Rides',
    rating: 5,
    testimonial: 'Zylo translated our operational idea into a working platform faster than expected. Their structured execution made scaling seamless.',
    clientName: 'Founder',
    clientRole: 'Founder, Posh Rides',
    clientImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    image: 'https://images.unsplash.com/photo-1633356322259-f8b46e623e42?w=600&h=400&fit=crop',
  },
];

export default function CaseStudiesCarousel() {
  const [current, setCurrent] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [allowScroll, setAllowScroll] = useState(false);

  const currentCase = cases[current];
  const imagesPerCase = 1; // Each case has one image in this version

  // Handle image cycling - show all images before allowing scroll
  const handleImageScroll = (direction: 'up' | 'down') => {
    if (direction === 'down') {
      if (imageIndex < imagesPerCase - 1) {
        setImageIndex(imageIndex + 1);
      } else if (current < cases.length - 1) {
        setCurrent(current + 1);
        setImageIndex(0);
      } else {
        // Allow scroll after cycling through all cases and images
        setAllowScroll(true);
      }
    } else {
      if (imageIndex > 0) {
        setImageIndex(imageIndex - 1);
      } else if (current > 0) {
        setCurrent(current - 1);
        setImageIndex(imagesPerCase - 1);
      }
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-black via-slate-900 to-brand-black">
      <div className="grain-overlay opacity-20" />
      
      <div className="container-x relative py-20 lg:py-32">
        <Reveal>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white/60">OUR CASES</h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16 items-center min-h-screen">
          {/* Left: Case Content */}
          <Reveal delay={0.1}>
            <div className="flex flex-col justify-center space-y-8">
              {/* Category Tags */}
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm">
                  {currentCase.category}
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm">
                  {currentCase.industry}
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm">
                  {currentCase.region}
                </span>
              </div>

              {/* Main Title */}
              <h3 className="text-4xl font-bold leading-[1.2] text-white lg:text-5xl">
                {currentCase.title}
              </h3>

              {/* Project Name */}
              <div>
                <h4 className="text-xl font-semibold text-white">{currentCase.projectName}</h4>
                <div className="mt-2 flex items-center gap-1">
                  {Array.from({ length: currentCase.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <p className="text-lg leading-relaxed text-white/70">
                {currentCase.testimonial}
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <img
                  src={currentCase.clientImage}
                  alt={currentCase.clientName}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-white italic">{currentCase.clientName}</p>
                  <p className="text-sm text-white/60">{currentCase.clientRole}</p>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => handleImageScroll('up')}
                  className="group rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
                  aria-label="Previous case"
                >
                  <ChevronUp size={20} className="group-hover:-translate-y-1 transition" />
                </button>
                <button
                  onClick={() => handleImageScroll('down')}
                  className="group rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
                  aria-label="Next case"
                >
                  <ChevronDown size={20} className="group-hover:translate-y-1 transition" />
                </button>
              </div>

              {/* Case Counter */}
              <div className="text-sm text-white/40">
                <span className="font-semibold">0{current + 1}</span>
                <span> / </span>
                <span>0{cases.length}</span>
              </div>
            </div>
          </Reveal>

          {/* Right: Case Image */}
          <Reveal delay={0.2} className="relative h-96 lg:h-full lg:min-h-96 overflow-hidden rounded-3xl">
            <img
              src={currentCase.image}
              alt={currentCase.projectName}
              className="h-full w-full object-cover transition-opacity duration-700"
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {/* Browse Indicator */}
            {!allowScroll && (
              <div className="absolute inset-x-0 bottom-4 flex justify-center">
                <div className="rounded-full bg-black/60 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
                  Scroll cases to continue ↓
                </div>
              </div>
            )}
          </Reveal>
        </div>

        {/* Info message when ready to scroll */}
        {allowScroll && (
          <div className="mt-12 text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-blue/30 bg-brand-blue/10 px-4 py-2 text-sm font-medium text-brand-blue backdrop-blur-sm">
              <ArrowRight size={16} />
              You can now scroll down to see more
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
