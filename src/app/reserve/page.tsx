'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { RestaurantSettings } from '@/types';
import { createReservation, getRestaurantSettings } from '@/lib/firebase/firestore';
import { CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';
import { generateWhatsAppReservationLink } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export default function ReservePage() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('19:30');
  const [guests, setGuests] = useState('2');
  const [specialRequest, setSpecialRequest] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getRestaurantSettings().then(setSettings);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Business rule validation
    if (!name.trim() || !phone.trim() || !date || !time) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    if (new Date(date) < new Date(todayStr)) {
      setErrorMsg('Reservations cannot be requested for past dates.');
      return;
    }

    const guestNum = parseInt(guests, 10);
    if (guestNum < 1 || guestNum > 12) {
      setErrorMsg('Party size must be between 1 and 12 guests.');
      return;
    }

    setSubmitting(true);
    try {
      await createReservation(settings?.restaurantId, {
        customerName: name,
        customerPhone: phone,
        customerEmail: email,
        date,
        time,
        guestCount: guestNum,
        specialRequest,
      });

      trackEvent('reservation_submitted', { name, guestCount: guests });
      setSubmitted(true);
    } catch (e) {
      console.error(e);
      setErrorMsg('Failed to process reservation request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!settings) {
    return (
      <div className="min-h-screen bg-espresso flex items-center justify-center text-gold">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
      </div>
    );
  }

  const whatsappUrl = generateWhatsAppReservationLink(
    settings.whatsappNumber,
    settings.name,
    name || 'Guest',
    parseInt(guests, 10),
    date || 'Today',
    time
  );

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar settings={settings} />
      <DesktopSocialSidebar settings={settings} />

      <section className="relative pt-36 pb-20 px-6 lg:px-16 max-w-3xl mx-auto">
        <div className="flex flex-col items-center text-center gap-4 mb-12">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            TABLE RESERVATION
          </span>
          <h1 className="font-serif-headline text-4xl sm:text-5xl font-normal text-cream">
            Reserve Your Experience
          </h1>
          <p className="text-xs text-soft-beige/80 font-light max-w-lg">
            Join us for specialty coffee, artisan morning dishes, or a relaxed evening dinner at Aurelia Café.
          </p>
        </div>

        <div className="bg-warm-black p-8 sm:p-12 rounded-2xl border border-gold/20 shadow-2xl">
          {errorMsg && (
            <div className="mb-6 p-4 rounded-lg bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {submitted ? (
            <div className="flex flex-col items-center text-center gap-4 py-8 animate-fade-in">
              <CheckCircle2 className="w-14 h-14 text-gold" />
              <h2 className="font-serif text-3xl text-cream font-bold">Reservation Request Received</h2>
              <p className="text-xs text-soft-beige/80 font-light leading-relaxed max-w-md">
                Thank you, <strong className="text-gold">{name}</strong>! Your table request for{' '}
                <strong className="text-cream">{guests} guests</strong> on <strong className="text-cream">{date}</strong> at{' '}
                <strong className="text-cream">{time}</strong> has been logged. Our host will confirm via call/SMS shortly.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 text-xs font-semibold tracking-wider text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Instant WhatsApp Confirmation
                </a>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 text-xs font-semibold tracking-wider text-cream border border-gold/40 hover:border-gold transition-all rounded-sm uppercase"
                >
                  New Reservation
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase font-semibold text-gold tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-espresso border border-gold/20 rounded-md px-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-semibold text-gold tracking-wider mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-espresso border border-gold/20 rounded-md px-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold text-gold tracking-wider mb-2">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rahul@example.com"
                  className="w-full bg-espresso border border-gold/20 rounded-md px-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs uppercase font-semibold text-gold tracking-wider mb-2">
                    Date *
                  </label>
                  <input
                    type="date"
                    required
                    min={todayStr}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded-md px-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-semibold text-gold tracking-wider mb-2">
                    Preferred Time *
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded-md px-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
                  >
                    <option value="09:00">09:00 AM</option>
                    <option value="10:30">10:30 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="14:00">02:00 PM</option>
                    <option value="17:00">05:00 PM</option>
                    <option value="19:30">07:30 PM</option>
                    <option value="21:00">09:00 PM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase font-semibold text-gold tracking-wider mb-2">
                    Number of Guests *
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded-md px-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase font-semibold text-gold tracking-wider mb-2">
                  Special Requests / Dietary Preferences
                </label>
                <textarea
                  rows={3}
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="Quiet table, anniversary cake, high chair needed, etc."
                  className="w-full bg-espresso border border-gold/20 rounded-md px-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 text-xs font-semibold tracking-widest text-espresso bg-gold hover:bg-gold-light transition-all rounded-md uppercase shadow-lg shadow-gold/10"
              >
                {submitting ? 'Submitting Request...' : 'REQUEST A TABLE'}
              </button>
            </form>
          )}
        </div>
      </section>

      <Footer settings={settings} />
    </main>
  );
}
