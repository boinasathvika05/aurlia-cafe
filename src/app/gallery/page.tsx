'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { GalleryCategory, GalleryImage, RestaurantSettings } from '@/types';
import { getGalleryImages, getRestaurantSettings } from '@/lib/firebase/firestore';
import { getOptimizedImageUrl } from '@/lib/cloudinary';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function GalleryPage() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('ALL');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    async function load() {
      const [s, g] = await Promise.all([
        getRestaurantSettings(),
        getGalleryImages(),
      ]);
      setSettings(s);
      setImages(g.filter(i => i.published));
    }
    load();
    trackEvent('page_view', { page: 'gallery' });
  }, []);

  const categories: GalleryCategory[] = ['ALL', 'FOOD', 'COFFEE', 'AMBIENCE', 'EVENTS'];

  const filteredImages = images.filter((img) =>
    activeCategory === 'ALL' ? true : img.category === activeCategory
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
      }
    },
    [selectedIndex, filteredImages.length]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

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

      {/* Gallery Header */}
      <section className="relative pt-36 pb-16 px-6 lg:px-16 text-center border-b border-gold/15 bg-gradient-to-b from-warm-black to-espresso">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            VISUAL EXPERIENCE
          </span>
          <h1 className="font-serif-headline text-5xl sm:text-6xl font-normal text-cream">
            Gallery
          </h1>
          <div className="w-16 h-[1.5px] bg-gold/40 mt-1" />
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 px-6 lg:px-16 border-b border-gold/10">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-widest transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-gold text-espresso shadow-md'
                  : 'bg-warm-black text-soft-beige/80 border border-gold/20 hover:border-gold hover:text-cream'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((img, idx) => (
            <div
              key={img.id}
              onClick={() => setSelectedIndex(idx)}
              className="relative aspect-square rounded-xl overflow-hidden border border-gold/20 shadow-md group cursor-pointer"
            >
              <Image
                src={getOptimizedImageUrl(img.imageUrl, 600)}
                alt={img.altText || img.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                <span className="text-xs font-serif text-cream font-bold">{img.title}</span>
                <span className="text-[10px] text-gold uppercase tracking-wider">{img.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedIndex !== null && filteredImages[selectedIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center lightbox-backdrop p-4">
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-warm-black/80 text-cream hover:text-gold transition-colors border border-gold/30"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Left Arrow */}
          <button
            onClick={() => setSelectedIndex(selectedIndex > 0 ? selectedIndex - 1 : filteredImages.length - 1)}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-warm-black/80 text-cream hover:text-gold transition-colors border border-gold/30"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image Container */}
          <div className="relative max-w-4xl max-h-[80vh] w-full h-full flex flex-col items-center justify-center">
            <div className="relative w-full h-[70vh] rounded-xl overflow-hidden border border-gold/30">
              <Image
                src={getOptimizedImageUrl(filteredImages[selectedIndex].imageUrl, 1200)}
                alt={filteredImages[selectedIndex].altText}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-serif text-xl text-cream">{filteredImages[selectedIndex].title}</h3>
              <p className="text-xs text-gold uppercase tracking-widest mt-0.5">
                {filteredImages[selectedIndex].category}
              </p>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => setSelectedIndex(selectedIndex < filteredImages.length - 1 ? selectedIndex + 1 : 0)}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-warm-black/80 text-cream hover:text-gold transition-colors border border-gold/30"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      <Footer settings={settings} />
    </main>
  );
}
