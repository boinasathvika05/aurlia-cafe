'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Heart } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function AboutSplitSection() {
  return (
    <section className="bg-espresso text-cream py-24 px-6 lg:px-16 border-t border-gold/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column Text */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6 lg:pr-8">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            ABOUT AURELIA
          </span>

          <h2 className="font-serif-headline text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.1] text-cream">
            More than just <br />
            <span className="italic text-soft-beige font-light">coffee and food.</span>
          </h2>

          <p className="text-sm sm:text-base text-soft-beige/80 font-light leading-relaxed max-w-lg">
            Aurelia Café is a warm, welcoming space where flavours meet feelings. We believe in simple ingredients, crafted with love.
          </p>

          <p className="text-sm italic text-gold/90 font-serif">
            — The Aurelia Team
          </p>

          <div className="pt-2">
            <Link
              href="/about"
              onClick={() => trackEvent('page_view', { source: 'about_story_cta' })}
              className="px-7 py-3.5 text-xs font-semibold tracking-[0.2em] text-cream border border-gold/40 hover:border-gold hover:text-gold transition-all duration-300 rounded-sm uppercase flex items-center gap-2 group"
            >
              OUR STORY
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Right Column Image & Stamp Badge matching input_file_0.png */}
        <div className="lg:col-span-6 relative flex justify-center items-center">
          <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-gold/20 shadow-2xl group">
            <Image
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
              alt="Aurelia Cafe Warm Dining Interior"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
          </div>

          {/* Stamp Badge */}
          <div className="badge-stamp -bottom-6 -right-2 sm:bottom-6 sm:-right-6 shadow-2xl z-20">
            <Heart className="w-3.5 h-3.5 text-gold mb-0.5" />
            <span className="font-bold">HAND MADE</span>
            <span className="text-[7.5px] text-cream/70 mt-0.5">WITH LOVE & CARE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
