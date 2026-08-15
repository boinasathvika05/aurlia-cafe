import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { getRestaurantSettings } from '@/lib/firebase/firestore';

export const revalidate = 3600;

export default async function TermsPage() {
  const settings = await getRestaurantSettings();

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar settings={settings} />
      <DesktopSocialSidebar settings={settings} />

      <section className="relative pt-36 pb-20 px-6 lg:px-16 max-w-4xl mx-auto">
        <div className="flex flex-col gap-4 mb-12">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            TERMS & CONDITIONS
          </span>
          <h1 className="font-serif-headline text-4xl sm:text-5xl font-normal text-cream">
            Terms of Service
          </h1>
          <p className="text-xs text-soft-beige/60">Last updated: August 15, 2026</p>
        </div>

        <div className="bg-warm-black p-8 sm:p-12 rounded-2xl border border-gold/20 shadow-2xl flex flex-col gap-6 text-xs text-soft-beige/80 leading-relaxed font-light">
          <h2 className="font-serif text-lg text-cream font-bold border-b border-gold/20 pb-2">
            1. Reservations & Table Requests
          </h2>
          <p>
            Submitting a table reservation request on Aurelia Café does not guarantee an immediate booking. Reservations are subject to availability and are confirmed only once verified by our restaurant team via call or WhatsApp.
          </p>

          <h2 className="font-serif text-lg text-cream font-bold border-b border-gold/20 pb-2">
            2. Cancellations & Grace Period
          </h2>
          <p>
            We hold reserved tables for 15 minutes past the scheduled booking time. If you need to modify or cancel your reservation, please notify us at least 2 hours in advance.
          </p>

          <h2 className="font-serif text-lg text-cream font-bold border-b border-gold/20 pb-2">
            3. Menu Prices & Availability
          </h2>
          <p>
            Prices and menu item availability are subject to seasonal ingredient availability and may change without prior notice.
          </p>
        </div>
      </section>

      <Footer settings={settings} />
    </main>
  );
}
