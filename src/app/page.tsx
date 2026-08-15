import React from 'react';
import Navbar from '@/components/layout/Navbar';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import HeroSection from '@/components/home/HeroSection';
import SignaturePicksSection from '@/components/home/SignaturePicksSection';
import AboutSplitSection from '@/components/home/AboutSplitSection';
import CinematicBanners from '@/components/home/CinematicBanners';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import VisitUsSection from '@/components/home/VisitUsSection';
import Footer from '@/components/layout/Footer';
import { getMenuItems, getRestaurantSettings, getReviews } from '@/lib/firebase/firestore';

export const revalidate = 60; // SSR with 60s cache revalidation

export default async function HomePage() {
  const settings = await getRestaurantSettings();
  const menuItems = await getMenuItems();
  const reviews = await getReviews();

  return (
    <main className="min-h-screen bg-espresso text-cream selection:bg-gold selection:text-espresso">
      {/* Fixed Sticky Header */}
      <Navbar settings={settings} />

      {/* Desktop Left Social Sidebar */}
      <DesktopSocialSidebar settings={settings} />

      {/* Hero Section */}
      <HeroSection settings={settings} />

      {/* Signature Picks (Cream Section) */}
      <SignaturePicksSection items={menuItems} whatsappNumber={settings.whatsappNumber} />

      {/* About Split Section */}
      <AboutSplitSection />

      {/* Cinematic Banners */}
      <CinematicBanners />

      {/* Testimonials Section */}
      <TestimonialsSection reviews={reviews} />

      {/* Visit Us & Contact Section */}
      <VisitUsSection settings={settings} />

      {/* Footer */}
      <Footer settings={settings} />
    </main>
  );
}
