'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { trackEvent } from '@/lib/analytics';

export default function CinematicBanners() {
  return (
    <section className="bg-espresso py-16 px-6 lg:px-16 border-t border-gold/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Banner 1 */}
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-gold/20 shadow-xl group flex flex-col justify-end p-8">
          <Image
            src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80"
            alt="Delicious Flavours"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent" />

          <div className="relative z-10 flex flex-col items-start gap-2">
            <h3 className="font-serif-headline text-xl font-bold text-cream">
              Flavours that feel like home.
            </h3>
            <p className="text-xs text-soft-beige/80 font-light line-clamp-2">
              Delicious food made with the finest ingredients.
            </p>
            <Link
              href="/menu"
              onClick={() => trackEvent('menu_view', { source: 'cinematic_banner_1' })}
              className="mt-2 px-5 py-2 text-[10px] font-semibold tracking-widest text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase"
            >
              EXPLORE MENU
            </Link>
          </div>
        </div>

        {/* Banner 2 */}
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-gold/20 shadow-xl group flex flex-col justify-end p-8">
          <Image
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80"
            alt="Brewed to Perfection"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent" />

          <div className="relative z-10 flex flex-col items-start gap-2">
            <h3 className="font-serif-headline text-xl font-bold text-cream">
              Brewed to perfection.
            </h3>
            <p className="text-xs text-soft-beige/80 font-light line-clamp-2">
              Every cup has a story and a moment of warmth.
            </p>
            <Link
              href="/menu"
              onClick={() => trackEvent('menu_view', { source: 'cinematic_banner_2' })}
              className="mt-2 px-5 py-2 text-[10px] font-semibold tracking-widest text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase"
            >
              EXPLORE MENU
            </Link>
          </div>
        </div>

        {/* Banner 3 */}
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-gold/20 shadow-xl group flex flex-col justify-end p-8">
          <Image
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80"
            alt="Good Food Good Mood"
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/60 to-transparent" />

          <div className="relative z-10 flex flex-col items-start gap-2">
            <h3 className="font-serif-headline text-xl font-bold text-cream">
              Good food. Good mood.
            </h3>
            <p className="text-xs text-soft-beige/80 font-light line-clamp-2">
              Create memories over great meals and artisan coffee.
            </p>
            <Link
              href="/reserve"
              onClick={() => trackEvent('reservation_created', { source: 'cinematic_banner_3' })}
              className="mt-2 px-5 py-2 text-[10px] font-semibold tracking-widest text-cream border border-gold/50 hover:border-gold hover:text-gold transition-all rounded-sm uppercase"
            >
              RESERVE A TABLE
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
