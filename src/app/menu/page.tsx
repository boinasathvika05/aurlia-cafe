'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { Category, MenuItem, RestaurantSettings } from '@/types';
import { getCategories, getMenuItems, getRestaurantSettings } from '@/lib/firebase/firestore';
import { getOptimizedImageUrl } from '@/lib/cloudinary';
import { formatPrice, generateWhatsAppOrderLink } from '@/lib/utils';
import { Search, Leaf, Flame, Sparkles, QrCode, X } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';
import QRCode from 'qrcode';

export default function MenuPage() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterVeg, setFilterVeg] = useState<boolean>(false);
  const [filterVegan, setFilterVegan] = useState<boolean>(false);
  const [filterSpicy, setFilterSpicy] = useState<boolean>(false);
  const [qrModalOpen, setQrModalOpen] = useState<boolean>(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    async function loadData() {
      const [s, c, m] = await Promise.all([
        getRestaurantSettings(),
        getCategories(),
        getMenuItems(),
      ]);
      setSettings(s);
      setCategories(c);
      setItems(m);
    }
    loadData();
    trackEvent('menu_view');
  }, []);

  // Generate QR Code for live menu URL
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const menuUrl = window.location.origin + '/menu';
      QRCode.toDataURL(menuUrl, { width: 300, margin: 2, color: { dark: '#0D0B09', light: '#F4EFE6' } })
        .then((url) => setQrDataUrl(url))
        .catch((err) => console.error(err));
    }
  }, []);

  if (!settings) {
    return (
      <div className="min-h-screen bg-espresso flex items-center justify-center text-gold">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
      </div>
    );
  }

  // Filter items logic
  const filteredItems = items.filter((item) => {
    // Category filter
    if (activeCategory !== 'ALL' && item.categoryId !== activeCategory) {
      return false;
    }
    // Search query
    if (
      searchQuery &&
      !item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !item.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    // Dietary filters
    if (filterVeg && !item.isVegetarian) return false;
    if (filterVegan && !item.isVegan) return false;
    if (filterSpicy && !item.isSpicy) return false;

    return true;
  });

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar settings={settings} />
      <DesktopSocialSidebar settings={settings} />

      {/* Menu Page Hero Header */}
      <section className="relative pt-36 pb-16 px-6 lg:px-16 text-center border-b border-gold/15 bg-gradient-to-b from-warm-black to-espresso">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            ARTISAN SELECTION
          </span>
          <h1 className="font-serif-headline text-5xl sm:text-6xl font-normal text-cream">
            Our Menu
          </h1>
          <p className="text-sm text-soft-beige/80 font-light">
            Handcrafted with the finest ingredients. Freshly brewed & prepared daily.
          </p>

          {/* QR Digital Menu Trigger */}
          <button
            onClick={() => setQrModalOpen(true)}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-espresso transition-all text-xs font-semibold uppercase tracking-wider"
          >
            <QrCode className="w-4 h-4" />
            Digital Table QR Menu
          </button>
        </div>
      </section>

      {/* Filters & Search Toolbar */}
      <section className="sticky top-[72px] z-30 bg-espresso/95 backdrop-blur-md border-b border-gold/15 py-6 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto flex flex-col gap-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
            <button
              onClick={() => setActiveCategory('ALL')}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-widest transition-all whitespace-nowrap ${
                activeCategory === 'ALL'
                  ? 'bg-gold text-espresso shadow-md'
                  : 'bg-warm-black text-soft-beige/80 border border-gold/20 hover:border-gold hover:text-cream'
              }`}
            >
              ALL
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-widest transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-gold text-espresso shadow-md'
                    : 'bg-warm-black text-soft-beige/80 border border-gold/20 hover:border-gold hover:text-cream'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Search & Dietary Filters */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-white/5">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/70" />
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-warm-black border border-gold/20 rounded-full pl-10 pr-4 py-2 text-xs text-cream placeholder-soft-beige/40 focus:outline-none focus:border-gold"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-soft-beige/60 hover:text-cream"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Toggle Badges */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-start sm:justify-end">
              <button
                onClick={() => setFilterVeg(!filterVeg)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
                  filterVeg
                    ? 'bg-emerald-800 text-white border border-emerald-500'
                    : 'bg-warm-black text-soft-beige/70 border border-white/10 hover:border-emerald-500/50'
                }`}
              >
                <Leaf className="w-3 h-3 text-emerald-400" /> Vegetarian
              </button>

              <button
                onClick={() => setFilterVegan(!filterVegan)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
                  filterVegan
                    ? 'bg-green-900 text-white border border-green-500'
                    : 'bg-warm-black text-soft-beige/70 border border-white/10 hover:border-green-500/50'
                }`}
              >
                <Leaf className="w-3 h-3 text-green-400" /> Vegan
              </button>

              <button
                onClick={() => setFilterSpicy(!filterSpicy)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
                  filterSpicy
                    ? 'bg-amber-900 text-white border border-amber-500'
                    : 'bg-warm-black text-soft-beige/70 border border-white/10 hover:border-amber-500/50'
                }`}
              >
                <Flame className="w-3 h-3 text-amber-400" /> Spicy
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu List Grid */}
      <section className="py-16 px-6 lg:px-16 max-w-7xl mx-auto">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gold/20 rounded-xl">
            <p className="text-soft-beige/60 font-light text-sm">
              No menu items match your search or filter selection.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('ALL');
                setFilterVeg(false);
                setFilterVegan(false);
                setFilterSpicy(false);
              }}
              className="mt-4 text-xs font-semibold text-gold underline uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-warm-black/60 border border-transparent hover:border-gold/15 transition-all duration-300 group"
              >
                {/* Thumbnail */}
                <div className="relative w-24 h-24 rounded-lg overflow-hidden shrink-0 border border-gold/20 bg-warm-black">
                  <Image
                    src={getOptimizedImageUrl(item.imageUrl, 400)}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="96px"
                  />
                  {!item.isAvailable && (
                    <div className="absolute inset-0 bg-espresso/80 backdrop-blur-[2px] flex items-center justify-center p-1 text-center">
                      <span className="text-[9px] font-bold text-amber-400 uppercase tracking-tighter">
                        Currently Unavailable
                      </span>
                    </div>
                  )}
                </div>

                {/* Details */}
                <div className="flex flex-col flex-grow justify-between min-h-[96px]">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl font-bold text-cream group-hover:text-gold transition-colors">
                        {item.name}
                      </h3>
                      <div className="flex-grow border-b border-dashed border-gold/30 mx-2 hidden sm:block" />
                      <span className="font-serif text-lg font-bold text-gold shrink-0">
                        {formatPrice(item.price)}
                      </span>
                    </div>

                    <p className="text-xs text-soft-beige/70 mt-1 font-light leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Badges & WhatsApp order */}
                  <div className="flex items-center justify-between pt-2 mt-1">
                    <div className="flex items-center gap-2">
                      {item.isVegetarian && (
                        <span className="text-[10px] text-emerald-400 font-semibold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800">
                          Veg
                        </span>
                      )}
                      {item.isVegan && (
                        <span className="text-[10px] text-green-400 font-semibold px-2 py-0.5 rounded bg-green-950/60 border border-green-800">
                          Vegan
                        </span>
                      )}
                      {item.allergens && item.allergens.length > 0 && (
                        <span className="text-[10px] text-soft-beige/40">
                          Contains: {item.allergens.join(', ')}
                        </span>
                      )}
                    </div>

                    {item.isAvailable && (
                      <a
                        href={generateWhatsAppOrderLink(settings.whatsappNumber, settings.name, item.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent('whatsapp_click', { item: item.name })}
                        className="text-[10px] font-semibold text-gold/80 hover:text-gold uppercase tracking-wider flex items-center gap-1"
                      >
                        Order <Sparkles className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Promotional Dessert Banner */}
      <section className="py-16 px-6 lg:px-16 bg-warm-black border-t border-b border-gold/15">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8 flex flex-col gap-3">
            <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
              SWEET INDULGENCE
            </span>
            <h3 className="font-serif-headline text-3xl sm:text-4xl font-normal text-cream">
              Craving something sweet?
            </h3>
            <p className="text-xs text-soft-beige/80 font-light">
              Indulge in our freshly baked artisanal cakes, chocolate fudge, and house dessert specials.
            </p>
          </div>
          <div className="md:col-span-4 flex justify-start md:justify-end">
            <button
              onClick={() => setActiveCategory('cat_desserts')}
              className="px-6 py-3 text-xs font-semibold tracking-widest text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase"
            >
              EXPLORE DESSERTS
            </button>
          </div>
        </div>
      </section>

      {/* QR Digital Menu Modal */}
      {qrModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/90 backdrop-blur-md">
          <div className="bg-warm-black border border-gold/30 rounded-2xl p-8 max-w-sm w-full flex flex-col items-center gap-6 shadow-2xl relative">
            <button
              onClick={() => setQrModalOpen(false)}
              className="absolute top-4 right-4 text-soft-beige/60 hover:text-cream"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center">
              <h3 className="font-serif text-2xl font-bold text-cream">{settings.name}</h3>
              <p className="text-xs text-gold mt-1 uppercase tracking-widest">Digital Table QR Menu</p>
            </div>

            {qrDataUrl && (
              <div className="p-4 bg-cream rounded-xl border border-gold/40">
                <img src={qrDataUrl} alt="Aurelia Cafe Digital Menu QR Code" className="w-52 h-52 object-contain" />
              </div>
            )}

            <p className="text-[11px] text-center text-soft-beige/70">
              Scan with your smartphone camera to view our live digital menu on your table!
            </p>

            <button
              onClick={() => setQrModalOpen(false)}
              className="w-full py-2.5 bg-gold text-espresso font-semibold text-xs rounded-sm uppercase tracking-wider"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Footer settings={settings} />
    </main>
  );
}
