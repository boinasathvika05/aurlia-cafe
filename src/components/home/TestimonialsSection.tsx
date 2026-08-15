'use client';

import React from 'react';
import { Star, Quote } from 'lucide-react';
import { Review } from '@/types';

interface TestimonialsSectionProps {
  reviews: Review[];
}

export default function TestimonialsSection({ reviews }: TestimonialsSectionProps) {
  const displayReviews = reviews.filter(r => r.published && r.featured);

  return (
    <section className="bg-[#120F0D] py-24 px-6 lg:px-16 border-t border-gold/10 relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3 text-center mb-16">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            GUEST REVIEWS
          </span>
          <h2 className="font-serif-headline text-4xl sm:text-5xl font-normal text-cream">
            Loved by Our Guests
          </h2>
          <div className="w-16 h-[1.5px] bg-gold/40 mt-2" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {displayReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-espresso/80 border border-gold/20 rounded-xl p-8 flex flex-col justify-between hover:border-gold/50 transition-all duration-300 shadow-xl relative group"
            >
              <Quote className="w-8 h-8 text-gold/20 absolute top-6 right-6 group-hover:text-gold/40 transition-colors" />

              <div className="flex flex-col gap-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>

                {/* Review text */}
                <p className="text-xs sm:text-sm text-soft-beige/90 leading-relaxed font-light italic">
                  "{rev.review}"
                </p>
              </div>

              {/* Customer Author */}
              <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-6">
                <div>
                  <h4 className="font-serif text-base font-bold text-cream">
                    {rev.customerName}
                  </h4>
                  <span className="text-[10px] text-gold/70 tracking-wider uppercase">Verified Guest</span>
                </div>
                <span className="text-[10px] text-soft-beige/40">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
