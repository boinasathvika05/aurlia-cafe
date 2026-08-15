'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { Category, MenuItem, RestaurantSettings } from '@/types';
import { getCategories, getMenuItems, getRestaurantSettings } from '@/lib/firebase/firestore';
import { getOptimizedImageUrl } from '@/lib/cloudinary';
import { formatPrice, generateWhatsAppOrderLink } from '@/lib/utils';
import { 
  Search, 
  Leaf, 
  Flame, 
  Sparkles, 
  QrCode, 
  X, 
  Coffee, 
  Utensils, 
  Cake, 
  GlassWater, 
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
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

  const coffeeItems = items.filter(i => i.categoryId === 'cat_coffee');
  const breakfastItems = items.filter(i => i.categoryId === 'cat_breakfast').slice(0, 3);

  const categoryIcons: Record<string, any> = {
    ALL: SlidersHorizontal,
    COFFEE: Coffee,
    BREAKFAST: Utensils,
    STARTERS: Utensils,
    MAINS: Utensils,
    DESSERTS: Cake,
    DRINKS: GlassWater,
  };

  const filteredItems = items.filter((item) => {
    if (activeCategory !== 'ALL' && item.categoryId !== activeCategory) {
      return false;
    }
    if (
      searchQuery &&
      !item.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !item.description.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    if (filterVeg && !item.isVegetarian) return false;
    if (filterVegan && !item.isVegan) return false;
    if (filterSpicy && !item.isSpicy) return false;

    return true;
  });

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar settings={settings} />
      <DesktopSocialSidebar settings={settings} />

      {/* Menu Header matching input_file_0.png */}
      <section className="relative pt-36 pb-14 px-6 lg:px-16 text-center border-b border-gold/15 bg-gradient-to-b from-warm-black to-espresso">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-3">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            HANDCRAFTED WITH FINEST INGREDIENTS
          </span>
          <h1 className="font-serif-headline text-5xl sm:text-6xl font-normal text-cream">
            Our Menu
          </h1>

          <button
            onClick={() => setQrModalOpen(true)}
            className="mt-2 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-espresso transition-all text-xs font-semibold uppercase tracking-wider"
          >
            <QrCode className="w-3.5 h-3.5" />
            Digital Table QR Menu
          </button>
        </div>
      </section>

      {/* Category Icons Row matching reference */}
      <section className="py-8 px-6 lg:px-16 border-b border-gold/15 bg-warm-black/80">
        <div className="max-w-4xl mx-auto flex items-center justify-center gap-6 sm:gap-8 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setActiveCategory('ALL')}
            className={`flex flex-col items-center gap-2 group min-w-[64px] ${
              activeCategory === 'ALL' ? 'text-gold' : 'text-soft-beige/60 hover:text-cream'
            }`}
          >
            <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
              activeCategory === 'ALL' ? 'border-gold bg-gold/10' : 'border-white/10 group-hover:border-gold/50'
            }`}>
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-semibold tracking-widest uppercase">ALL</span>
          </button>

          {categories.map((cat) => {
            const IconComponent = categoryIcons[cat.name] || Utensils;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex flex-col items-center gap-2 group min-w-[64px] ${
                  isActive ? 'text-gold' : 'text-soft-beige/60 hover:text-cream'
                }`}
              >
                <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                  isActive ? 'border-gold bg-gold/10' : 'border-white/10 group-hover:border-gold/50'
                }`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-semibold tracking-widest uppercase">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Search & Dietary Filters */}
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 mt-4 border-t border-white/5">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/70" />
            <input
              type="text"
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-espresso border border-gold/20 rounded-full pl-10 pr-4 py-2 text-xs text-cream placeholder-soft-beige/40 focus:outline-none focus:border-gold"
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

          <div className="flex items-center gap-3 w-full sm:w-auto justify-start sm:justify-end">
            <button
              onClick={() => setFilterVeg(!filterVeg)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
                filterVeg
                  ? 'bg-emerald-800 text-white border border-emerald-500'
                  : 'bg-espresso text-soft-beige/70 border border-white/10'
              }`}
            >
              <Leaf className="w-3 h-3 text-emerald-400" /> Veg
            </button>

            <button
              onClick={() => setFilterVegan(!filterVegan)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
                filterVegan
                  ? 'bg-green-900 text-white border border-green-500'
                  : 'bg-espresso text-soft-beige/70 border border-white/10'
              }`}
            >
              <Leaf className="w-3 h-3 text-green-400" /> Vegan
            </button>

            <button
              onClick={() => setFilterSpicy(!filterSpicy)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 transition-all ${
                filterSpicy
                  ? 'bg-amber-900 text-white border border-amber-500'
                  : 'bg-espresso text-soft-beige/70 border border-white/10'
              }`}
            >
              <Flame className="w-3 h-3 text-amber-400" /> Spicy
            </button>
          </div>
        </div>
      </section>

      {/* Structured Editorial Sections matching input_file_0.png */}
      <section className="py-16 px-6 lg:px-16 max-w-6xl mx-auto flex flex-col gap-20">
        {/* Coffee Section with Leader Lines & Pouring Photo */}
        {(activeCategory === 'ALL' || activeCategory === 'cat_coffee') && (
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between border-b border-gold/20 pb-3">
              <h2 className="font-serif-headline text-3xl font-bold text-cream uppercase tracking-wide">
                Coffee
              </h2>
              <span className="text-[11px] font-semibold text-gold tracking-widest uppercase flex items-center gap-1">
                SEE ALL <ArrowRight className="w-3 h-3" />
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Dotted Leader Line List */}
              <div className="lg:col-span-7 flex flex-col gap-5">
                {coffeeItems.map((item) => (
                  <div key={item.id} className="flex flex-col gap-1">
                    <div className="flex items-baseline justify-between w-full">
                      <span className="font-serif text-lg font-bold text-cream uppercase">{item.name}</span>
                      <div className="dotted-leader" />
                      <span className="font-serif text-base font-bold text-gold shrink-0">{formatPrice(item.price)}</span>
                    </div>
                    <p className="text-xs text-soft-beige/60 font-light">{item.description}</p>
                  </div>
                ))}
              </div>

              {/* Right Coffee Pouring Image */}
              <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80"
                  alt="Specialty Coffee Pouring"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        )}

        {/* Breakfast Section with Food Cards */}
        {(activeCategory === 'ALL' || activeCategory === 'cat_breakfast') && (
          <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between border-b border-gold/20 pb-3">
              <h2 className="font-serif-headline text-3xl font-bold text-cream uppercase tracking-wide">
                Breakfast
              </h2>
              <span className="text-[11px] font-semibold text-gold tracking-widest uppercase flex items-center gap-1">
                SEE ALL <ArrowRight className="w-3 h-3" />
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {breakfastItems.map((item) => (
                <div key={item.id} className="bg-warm-black border border-gold/20 rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image src={getOptimizedImageUrl(item.imageUrl, 500)} alt={item.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5 flex flex-col gap-2">
                    <h3 className="font-serif text-base font-bold text-cream uppercase">{item.name}</h3>
                    <span className="font-serif text-sm font-bold text-gold">{formatPrice(item.price)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Craving Something Sweet Banner matching reference */}
        <div className="relative aspect-[21/9] sm:aspect-[24/9] rounded-2xl overflow-hidden border border-gold/30 shadow-2xl flex items-center p-8 sm:p-12">
          <Image
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80"
            alt="Chocolate Cake Dessert"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/80 to-transparent" />

          <div className="relative z-10 flex flex-col items-start gap-4 max-w-md">
            <h3 className="font-serif-headline text-3xl sm:text-4xl font-normal text-cream leading-tight">
              Craving something <br /> sweet?
            </h3>
            <p className="text-xs text-soft-beige/80 font-light">
              Indulge in our irresistible desserts handcrafted daily by our pastry chef.
            </p>
            <button
              onClick={() => setActiveCategory('cat_desserts')}
              className="mt-2 px-6 py-3 text-xs font-semibold tracking-widest text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase"
            >
              EXPLORE DESSERTS
            </button>
          </div>
        </div>

        {/* All Filtered Items */}
        {activeCategory !== 'ALL' && activeCategory !== 'cat_coffee' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredItems.map(item => (
              <div key={item.id} className="flex items-start gap-4 p-4 rounded-xl bg-warm-black border border-gold/15">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-gold/20">
                  <Image src={getOptimizedImageUrl(item.imageUrl, 300)} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-col flex-grow">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-serif text-lg font-bold text-cream uppercase">{item.name}</h3>
                    <span className="font-serif text-base font-bold text-gold">{formatPrice(item.price)}</span>
                  </div>
                  <p className="text-xs text-soft-beige/70 mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* QR Digital Menu Modal */}
      {qrModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/90 backdrop-blur-md">
          <div className="bg-warm-black border border-gold/30 rounded-2xl p-8 max-w-sm w-full flex flex-col items-center gap-6 shadow-2xl relative">
            <button onClick={() => setQrModalOpen(false)} className="absolute top-4 right-4 text-soft-beige/60">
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
            <button onClick={() => setQrModalOpen(false)} className="w-full py-2.5 bg-gold text-espresso font-semibold text-xs rounded-sm uppercase tracking-wider">
              Close
            </button>
          </div>
        </div>
      )}

      <Footer settings={settings} />
    </main>
  );
}
