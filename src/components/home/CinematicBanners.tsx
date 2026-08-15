'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function CinematicBanners() {
  const banners = [
    {
      title: 'Flavours that feel like home.',
      subtitle: 'Delicious food made with the finest ingredients.',
      buttonText: 'EXPLORE MENU',
      href: '/menu',
      image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281292?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Brewed to perfection.',
      subtitle: 'Every cup has a story.',
      buttonText: 'EXPLORE MENU',
      href: '/menu',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1000&q=80',
    },
    {
      title: 'Good food. Good mood.',
      subtitle: 'Create memories over great meals.',
      buttonText: 'RESERVE A TABLE',
      href: '/reserve',
      image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=80',
    },
  ];

  return (
    <section className="bg-espresso py-16 px-6 lg:px-16 border-t border-gold/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {banners.map((banner, index) => (
          <div
            key={index}
            className="relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden border border-gold/20 shadow-xl group flex flex-col justify-end p-6"
          >
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-1000"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/50 to-transparent" />

            <div className="relative z-10 flex flex-col gap-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-cream leading-tight">
                {banner.title}
              </h3>
              <p className="text-xs text-soft-beige/70 font-light">
                {banner.subtitle}
              </p>
              <div className="pt-2">
                <Link
                  href={banner.href}
                  onClick={() => trackEvent('page_view', { banner: banner.title })}
                  className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-gold hover:text-cream transition-colors uppercase group/btn"
                >
                  {banner.buttonText}
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
