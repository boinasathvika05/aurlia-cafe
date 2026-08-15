'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import HeroSection from '@/components/home/HeroSection';
import SignaturePicksSection from '@/components/home/SignaturePicksSection';
import AboutSplitSection from '@/components/home/AboutSplitSection';
import CinematicBanners from '@/components/home/CinematicBanners';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import VisitUsSection from '@/components/home/VisitUsSection';
import { MenuItem, RestaurantSettings, Review } from '@/types';
import { getMenuItems, getRestaurantSettings, getReviews } from '@/lib/firebase/firestore';

export default function HomePage() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const [items, setItems] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    async function loadData() {
      const [s, m, r] = await Promise.all([
        getRestaurantSettings(),
        getMenuItems(),
        getReviews(),
      ]);
      setSettings(s);
      setItems(m);
      setReviews(r);
    }
    loadData();
  }, []);

  if (!settings) {
    return (
      <div className="min-h-screen bg-espresso flex items-center justify-center text-gold">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-espresso text-cream overflow-x-hidden">
      <Navbar settings={settings} />
      <DesktopSocialSidebar settings={settings} />

      <HeroSection settings={settings} />
      <SignaturePicksSection items={items} whatsappNumber={settings.whatsappNumber} />
      <AboutSplitSection />
      <CinematicBanners />
      <TestimonialsSection reviews={reviews} />
      <VisitUsSection settings={settings} />

      <Footer settings={settings} />
    </main>
  );
}
