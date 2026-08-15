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
    <section className="relative min-h-screen bg-espresso text-cream flex items-center pt-24 pb-16 px-6 lg:px-16 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 lg:pl-12">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-[11px] font-semibold tracking-[0.25em] uppercase">
            <span>{settings.tagline || 'GOOD FOOD • GOOD MOOD.'}</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif-headline text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-normal leading-[1.05] tracking-tight text-cream">
            A slower <br />
            <span className="italic font-light text-soft-beige">kind of</span> <br />
            morning.
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-soft-beige/80 max-w-lg font-light leading-relaxed">
            {settings.heroSubheadline || 'Specialty coffee, artisan food and good company.'}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link
              href="/menu"
              onClick={() => trackEvent('menu_view', { source: 'hero_primary' })}
              className="px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-espresso bg-gold hover:bg-gold-light transition-all duration-300 rounded-sm uppercase shadow-lg shadow-gold/10 flex items-center gap-2 group"
            >
              EXPLORE MENU
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/contact"
              onClick={() => trackEvent('directions_click', { source: 'hero_secondary' })}
              className="px-8 py-3.5 text-xs font-semibold tracking-[0.18em] text-cream border border-gold/40 hover:border-gold hover:text-gold transition-all duration-300 rounded-sm uppercase flex items-center gap-2"
            >
              <MapPin className="w-3.5 h-3.5 text-gold" />
              FIND US
            </Link>
          </div>
        </div>

        {/* Right Hero Image Column */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <div className="relative w-full max-w-md lg:max-w-none aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden border border-gold/20 shadow-2xl group">
            <Image
              src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80"
              alt="Artisan Latte Coffee Cup"
              fill
              priority
              className="object-cover group-hover:scale-105 transition-transform duration-1000"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
          </div>

          {/* Decorative Corner Element */}
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-gold/40 rounded-br-2xl pointer-events-none hidden sm:block" />
        </div>
      </div>
    </section>
  );
}
