import React from 'react';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { getRestaurantSettings } from '@/lib/firebase/firestore';
import { Coffee, Heart, Award, Users } from 'lucide-react';

export const revalidate = 60;

export default async function AboutPage() {
  const settings = await getRestaurantSettings();

  const stats = [
    { label: 'Years of Passion', value: '5+', icon: Coffee },
    { label: 'Signature Dishes', value: '20+', icon: Award },
    { label: 'Happy Customers', value: '10K+', icon: Users },
    { label: '5-Star Reviews', value: '50+', icon: Heart },
  ];

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar settings={settings} />
      <DesktopSocialSidebar settings={settings} />

      {/* About Hero Header */}
      <section className="relative pt-36 pb-16 px-6 lg:px-16 text-center border-b border-gold/15 bg-gradient-to-b from-warm-black to-espresso">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            OUR STORY
          </span>
          <h1 className="font-serif-headline text-5xl sm:text-6xl font-normal text-cream">
            About Us
          </h1>
          <div className="w-16 h-[1.5px] bg-gold/40 mt-1" />
        </div>
      </section>

      {/* Split Story Section */}
      <section className="py-20 px-6 lg:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className="text-[11px] font-semibold tracking-[0.25em] text-gold uppercase">
            OUR PHILOSOPHY
          </span>
          <h2 className="font-serif-headline text-3xl sm:text-4xl lg:text-5xl font-normal text-cream leading-tight">
            Crafting memorable moments over artisan coffee & food.
          </h2>
          <p className="text-sm text-soft-beige/80 font-light leading-relaxed">
            Aurelia Café was born out of a love for honest food, great coffee and meaningful conversations. We source the best ingredients and treat every dish as a work of art.
          </p>
          <p className="text-sm text-soft-beige/80 font-light leading-relaxed">
            Whether you are joining us for a quiet morning espresso, an artisan brunch with family, or an evening dessert, our space is designed to give you a calm, luxurious sanctuary in the city.
          </p>
        </div>

        <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-gold/20 shadow-2xl">
          <Image
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80"
            alt="Aurelia Cafe Interior"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-16 px-6 lg:px-16 bg-warm-black border-t border-b border-gold/15">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div key={i} className="flex flex-col items-center text-center gap-3 p-6 border border-gold/15 rounded-xl bg-espresso/50">
                <Icon className="w-6 h-6 text-gold" />
                <span className="font-serif-headline text-4xl sm:text-5xl font-bold text-cream">
                  {stat.value}
                </span>
                <span className="text-xs text-soft-beige/70 font-light uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Editorial Quote Section */}
      <section className="py-24 px-6 lg:px-16 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-6">
          <p className="font-serif text-3xl sm:text-4xl italic text-gold font-light leading-snug">
            "Good food brings people together. Great moments stay forever."
          </p>
          <div className="w-12 h-[1px] bg-gold/40" />
        </div>
      </section>

      <Footer settings={settings} />
    </main>
  );
}
