'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { RestaurantSettings } from '@/types';
import { getRestaurantSettings } from '@/lib/firebase/firestore';
import { Coffee, Utensils, Users, Star } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function AboutPage() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);

  useEffect(() => {
    getRestaurantSettings().then(setSettings);
    trackEvent('page_view', { page: 'about' });
  }, []);

  if (!settings) {
    return (
      <div className="min-h-screen bg-espresso flex items-center justify-center text-gold">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar settings={settings} />
      <DesktopSocialSidebar settings={settings} />

      {/* Header */}
      <section className="relative pt-36 pb-16 px-6 lg:px-16 text-center border-b border-gold/15 bg-gradient-to-b from-warm-black to-espresso">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            OUR STORY
          </span>
          <h1 className="font-serif-headline text-5xl sm:text-6xl font-normal text-cream">
            About Us
          </h1>
          <div className="w-16 h-[1.5px] bg-gold/40 mt-1" />
        </div>
      </section>

      {/* Story & Image Grid matching input_file_0.png */}
      <section className="py-20 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
              CRAFTED WITH PASSION
            </span>
            <h2 className="font-serif-headline text-4xl sm:text-5xl font-normal text-cream leading-tight">
              A space where flavours meet feelings.
            </h2>
            <p className="text-sm sm:text-base text-soft-beige/80 font-light leading-relaxed">
              Aurelia Café was born out of a love for honest food, great coffee and meaningful conversations. We source the best ingredients and treat every dish as a work of art.
            </p>
            <p className="text-sm sm:text-base text-soft-beige/80 font-light leading-relaxed">
              Every bean is carefully roasted, every pastry hand-laminated daily, and every table prepared to offer a moment of warmth and relaxation.
            </p>
          </div>

          <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/25 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
              alt="Aurelia Cafe Warm Dining Atmosphere"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 4 Stat Boxes matching input_file_0.png */}
      <section className="py-16 px-6 lg:px-16 bg-warm-black border-t border-b border-gold/15">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center gap-3 p-6 rounded-xl bg-espresso border border-gold/20 shadow-lg">
            <Coffee className="w-6 h-6 text-gold" />
            <span className="font-serif text-3xl sm:text-4xl font-bold text-cream">5+</span>
            <span className="text-xs text-soft-beige/70 uppercase tracking-widest">Years of Passion</span>
          </div>

          <div className="flex flex-col items-center text-center gap-3 p-6 rounded-xl bg-espresso border border-gold/20 shadow-lg">
            <Utensils className="w-6 h-6 text-gold" />
            <span className="font-serif text-3xl sm:text-4xl font-bold text-cream">20+</span>
            <span className="text-xs text-soft-beige/70 uppercase tracking-widest">Signature Dishes</span>
          </div>

          <div className="flex flex-col items-center text-center gap-3 p-6 rounded-xl bg-espresso border border-gold/20 shadow-lg">
            <Users className="w-6 h-6 text-gold" />
            <span className="font-serif text-3xl sm:text-4xl font-bold text-cream">10K+</span>
            <span className="text-xs text-soft-beige/70 uppercase tracking-widest">Happy Customers</span>
          </div>

          <div className="flex flex-col items-center text-center gap-3 p-6 rounded-xl bg-espresso border border-gold/20 shadow-lg">
            <Star className="w-6 h-6 text-gold" />
            <span className="font-serif text-3xl sm:text-4xl font-bold text-cream">50+</span>
            <span className="text-xs text-soft-beige/70 uppercase tracking-widest">5-Star Reviews</span>
          </div>
        </div>
      </section>

      {/* Handwritten Cursive Script Quote Block matching input_file_0.png */}
      <section className="py-24 px-6 lg:px-16 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="text-4xl sm:text-6xl text-gold font-cursive-quote leading-relaxed">
            &ldquo;Good food brings people together. Great moments stay forever.&rdquo;
          </span>
          <div className="w-12 h-[1px] bg-gold/40 mt-2" />
        </div>
      </section>

      <Footer settings={settings} />
    </main>
  );
}
