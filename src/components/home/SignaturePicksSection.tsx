'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Leaf, Sparkles } from 'lucide-react';
import { MenuItem } from '@/types';
import { formatPrice, generateWhatsAppOrderLink } from '@/lib/utils';
import { getOptimizedImageUrl } from '@/lib/cloudinary';
import { trackEvent } from '@/lib/analytics';

interface SignaturePicksSectionProps {
  items: MenuItem[];
  whatsappNumber: string;
}

export default function SignaturePicksSection({ items, whatsappNumber }: SignaturePicksSectionProps) {
  // Display featured or first 4 signature items
  const signatureItems = items.filter(i => i.isFeatured).slice(0, 4);

  return (
    <section className="bg-cream text-espresso py-20 px-6 lg:px-16 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-14">
          <div className="flex items-center gap-4">
            <div className="w-12 h-[1px] bg-gold-dark/40 hidden sm:block" />
            <h2 className="font-serif-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-widest uppercase text-warm-black">
              SIGNATURE PICKS
            </h2>
            <div className="w-12 h-[1px] bg-gold-dark/40 hidden sm:block" />
          </div>

          <Link
            href="/menu"
            onClick={() => trackEvent('menu_view', { source: 'signature_picks_header' })}
            className="text-xs font-semibold tracking-[0.2em] text-gold-dark hover:text-espresso transition-colors flex items-center gap-2 uppercase group"
          >
            VIEW FULL MENU
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Signature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {signatureItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-t-[2.5rem] rounded-b-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between border border-soft-beige/60 group"
            >
              <div>
                {/* Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-muted">
                  <Image
                    src={getOptimizedImageUrl(item.imageUrl, 600)}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {item.isVegetarian && (
                    <span className="absolute top-3 right-3 bg-emerald-800/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 backdrop-blur-sm">
                      <Leaf className="w-3 h-3" /> Veg
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-2">
                  <h3 className="font-serif text-xl font-bold text-warm-black uppercase tracking-wide group-hover:text-gold-dark transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Price & Order Action */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-soft-beige/40 mt-2">
                <span className="font-serif text-lg font-bold text-warm-black">
                  {formatPrice(item.price)}
                </span>
                <a
                  href={generateWhatsAppOrderLink(whatsappNumber, 'Aurelia Café', item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { item: item.name })}
                  className="text-[11px] font-semibold tracking-wider text-gold-dark hover:text-espresso transition-colors uppercase flex items-center gap-1"
                >
                  Order <Sparkles className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
