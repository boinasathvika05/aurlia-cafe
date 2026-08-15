import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { getRestaurantSettings } from '@/lib/firebase/firestore';

export const revalidate = 3600;

export default async function PrivacyPage() {
  const settings = await getRestaurantSettings();

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar settings={settings} />
      <DesktopSocialSidebar settings={settings} />

      <section className="relative pt-36 pb-20 px-6 lg:px-16 max-w-4xl mx-auto">
        <div className="flex flex-col gap-4 mb-12">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            LEGAL & COMPLIANCE
          </span>
          <h1 className="font-serif-headline text-4xl sm:text-5xl font-normal text-cream">
            Privacy Policy
          </h1>
          <p className="text-xs text-soft-beige/60">Last updated: August 15, 2026</p>
        </div>

        <div className="bg-warm-black p-8 sm:p-12 rounded-2xl border border-gold/20 shadow-2xl flex flex-col gap-6 text-xs text-soft-beige/80 leading-relaxed font-light">
          <h2 className="font-serif text-lg text-cream font-bold border-b border-gold/20 pb-2">
            1. Information We Collect
          </h2>
          <p>
            When you request a table reservation or submit a contact inquiry on Aurelia Café, we collect your name, phone number, email address, requested date/time, and special dining requests.
          </p>

          <h2 className="font-serif text-lg text-cream font-bold border-b border-gold/20 pb-2">
            2. How We Use Your Information
          </h2>
          <p>
            Your information is used strictly to confirm table reservations, communicate booking updates via SMS or WhatsApp, and respond to your direct inquiries. We do not sell or rent your personal data to third parties.
          </p>

          <h2 className="font-serif text-lg text-cream font-bold border-b border-gold/20 pb-2">
            3. Data Security & Storage
          </h2>
          <p>
            All customer data is encrypted in transit and stored securely using Firebase Cloud Security Rules. Access is restricted to authorized restaurant management staff only.
          </p>

          <h2 className="font-serif text-lg text-cream font-bold border-b border-gold/20 pb-2">
            4. Contact Us
          </h2>
          <p>
            If you have questions regarding this Privacy Policy or wish to request data removal, please contact us at {settings.email} or call {settings.phone}.
          </p>
        </div>
      </section>

      <Footer settings={settings} />
    </main>
  );
}
