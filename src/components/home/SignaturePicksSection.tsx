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
  const signatureItems = items.filter(i => i.isFeatured).slice(0, 4);

  return (
    <section className="bg-[#F4EFE6] text-[#15120F] py-24 px-6 lg:px-16 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header with Ornament Divider matching input_file_0.png */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-[#A67A3D]/40 hidden sm:block" />
              <h2 className="font-serif-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[0.15em] uppercase text-[#15120F]">
                SIGNATURE PICKS
              </h2>
              <div className="w-12 h-[1px] bg-[#A67A3D]/40 hidden sm:block" />
            </div>
            {/* Flourish Ornament Line */}
            <div className="flex items-center gap-2 text-[#A67A3D] text-xs">
              <span className="w-8 h-[1px] bg-[#A67A3D]/30" />
              <span>✧</span>
              <span className="w-8 h-[1px] bg-[#A67A3D]/30" />
            </div>
          </div>

          <Link
            href="/menu"
            onClick={() => trackEvent('menu_view', { source: 'signature_picks_header' })}
            className="text-xs font-semibold tracking-[0.2em] text-[#A67A3D] hover:text-[#15120F] transition-colors flex items-center gap-2 uppercase group"
          >
            VIEW FULL MENU
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 4 Cards Grid with Arched Top Images matching input_file_0.png */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {signatureItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#FBF9F5] rounded-t-[3.5rem] rounded-b-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col justify-between border border-[#E3D9C9] group"
            >
              <div>
                {/* Arched Top Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE7DA] rounded-t-[3.5rem]">
                  <Image
                    src={getOptimizedImageUrl(item.imageUrl, 600)}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-108 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {item.isVegetarian && (
                    <span className="absolute top-4 right-4 bg-emerald-900/90 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 backdrop-blur-sm">
                      <Leaf className="w-3 h-3" /> Veg
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#15120F] uppercase tracking-wide group-hover:text-[#A67A3D] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Price Footer */}
              <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-[#E3D9C9]/60 mt-2">
                <span className="font-serif text-lg font-bold text-[#15120F]">
                  {formatPrice(item.price)}
                </span>
                <a
                  href={generateWhatsAppOrderLink(whatsappNumber, 'Aurelia Café', item.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { item: item.name })}
                  className="text-[11px] font-semibold tracking-wider text-[#A67A3D] hover:text-[#15120F] transition-colors uppercase flex items-center gap-1"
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
