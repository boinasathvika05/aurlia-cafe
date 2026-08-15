'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MapPin } from 'lucide-react';
import { RestaurantSettings } from '@/types';
import { trackEvent } from '@/lib/analytics';

interface HeroSectionProps {
  settings: RestaurantSettings;
}

export default function HeroSection({ settings }: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen bg-espresso text-cream flex items-center pt-28 pb-16 px-6 lg:px-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Right Scroll Indicator (Visible on desktop matching reference) */}
      <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
        <div className="w-2 h-2 rounded-full bg-gold shadow-lg shadow-gold/50" />
        <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold/40 via-gold/20 to-transparent mt-2" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Content Column matching input_file_0.png */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 lg:pl-10">
          {/* Eyebrow */}
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            {settings.tagline || 'GOOD FOOD • GOOD MOOD.'}
          </span>

          {/* Headline matching exact font size and line height */}
          <h1 className="font-serif-headline text-5xl sm:text-7xl lg:text-8xl font-normal leading-[1.02] tracking-tight text-cream">
            A slower <br />
            <span className="italic font-light text-soft-beige/90">kind of</span> <br />
            morning.
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-soft-beige/80 max-w-md font-light leading-relaxed">
            {settings.heroSubheadline || 'Specialty coffee, artisan food and good company.'}
          </p>

          {/* Action Buttons matching reference */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/menu"
              onClick={() => trackEvent('menu_view', { source: 'hero_primary' })}
              className="px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-espresso bg-gold hover:bg-gold-light transition-all duration-300 rounded-sm uppercase shadow-lg shadow-gold/10"
            >
              EXPLORE MENU
            </Link>

            <Link
              href="/contact"
              onClick={() => trackEvent('directions_click', { source: 'hero_secondary' })}
              className="px-8 py-3.5 text-xs font-semibold tracking-[0.2em] text-cream border border-gold/50 hover:border-gold hover:text-gold transition-all duration-300 rounded-sm uppercase"
            >
              FIND US
            </Link>
          </div>
        </div>

        {/* Right Hero Image Container */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <div className="relative w-full aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden border border-gold/25 shadow-2xl group">
            <Image
              src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80"
              alt="Aurelia Cafe Artisan Latte Art"
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
