'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const testimonials = [
  {
    id: 1,
    company: 'tixbase',
    logo: 'https://images.unsplash.com/photo-1611339555312-e607c04352fa?w=100&h=100&fit=crop',
    testimonial:
      'Building DeFi infrastructure requires precision and deep domain knowledge. Zylo delivered both without compromise. The architecture they designed scales seamlessly with our protocol\'s growth.',
    author: 'Etienne',
    role: 'Co-founder, MYSO Finance',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop',
    rating: 5,
  },
  {
    id: 2,
    company: 'myso finance',
    logo: 'https://images.unsplash.com/photo-1611339555312-e607c04352fa?w=100&h=100&fit=crop',
    testimonial:
      'The team understood our complex requirements and delivered a system that exceeded expectations. Their attention to detail and commitment to quality was exceptional throughout.',
    author: 'Sarah',
    role: 'CEO, NextGen Finance',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop',
    rating: 5,
  },
  {
    id: 3,
    company: 'enzyme',
    logo: 'https://images.unsplash.com/photo-1611339555312-e607c04352fa?w=100&h=100&fit=crop',
    testimonial:
      'Working with the team was seamless. They brought both technical expertise and strategic thinking. The final product is robust, scalable, and a perfect fit for our vision.',
    author: 'Marcus',
    role: 'Founder, Enzyme',
    authorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop',
    rating: 5,
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const testimonial = testimonials[current];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-brand-black py-20 lg:py-32">
      <div className="grain-overlay opacity-20" />

      {/* Background gradient orbs */}
      <div
        aria-hidden
        className="absolute -top-96 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-96 left-0 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl"
      />

      <div className="container-x relative">
        {/* Heading */}
        <Reveal>
          <h2 className="text-5xl font-bold lg:text-6xl">
            <span className="text-white">IKFTECH </span>
            <span className="text-cyan-400 italic">Solutions</span>
          </h2>
        </Reveal>

        {/* Testimonial Card */}
        <Reveal delay={0.1} className="mt-16 max-w-4xl">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm lg:p-12">
            {/* Logo */}
            <div className="mb-8 flex items-center justify-center lg:justify-start">
              <div className="h-16 w-16 rounded-xl border border-white/20 bg-white/10 flex items-center justify-center">
                <img
                  src={testimonial.logo}
                  alt={testimonial.company}
                  className="h-12 w-12 object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Testimonial Text */}
            <p className="text-xl leading-relaxed text-white lg:text-2xl">
              {testimonial.testimonial}
            </p>

            {/* Author Section */}
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-8">
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.authorImage}
                  alt={testimonial.author}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-white italic">{testimonial.author}</p>
                  <p className="text-sm text-white/60">{testimonial.role}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <div key={i} className="h-2 w-2 rounded-full bg-cyan-400" />
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Navigation */}
        <Reveal delay={0.2} className="mt-12 flex items-center justify-between">
          <div className="flex gap-3">
            <button
              onClick={prevSlide}
              className="group rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-1 transition" />
            </button>
            <button
              onClick={nextSlide}
              className="group rounded-full border border-white/20 bg-white/10 p-3 text-white backdrop-blur-sm transition hover:bg-white/20"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} className="group-hover:translate-x-1 transition" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === current ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
