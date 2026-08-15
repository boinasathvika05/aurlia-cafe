'use client';

import React, { useState } from 'react';
import { RestaurantSettings, Reservation } from '@/types';
import { createReservation } from '@/lib/firebase/firestore';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface VisitUsSectionProps {
  settings: RestaurantSettings;
}

export default function VisitUsSection({ settings }: VisitUsSectionProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guestCount, setGuestCount] = useState('2');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const reservation: Reservation = {
      id: 'res_' + Date.now(),
      restaurantId: 'aurelia',
      customerName,
      customerPhone,
      customerEmail: 'guest@aureliacafe.com',
      date,
      time,
      guestCount: parseInt(guestCount, 10),
      status: 'CONFIRMED',
      createdAt: new Date().toISOString(),
    };

    await createReservation('aurelia', reservation);
    setSubmitting(false);
    setSubmitted(true);
    trackEvent('reservation_created', { guestCount });
  };

  return (
    <section className="bg-espresso text-cream py-24 px-6 lg:px-16 border-t border-gold/15 relative">
      <div className="max-w-7xl mx-auto flex flex-col gap-14">
        {/* Header */}
        <div className="text-center flex flex-col items-center gap-3">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            FIND & BOOK
          </span>
          <h2 className="font-serif-headline text-4xl sm:text-5xl font-normal text-cream">
            Contact & Visit Us
          </h2>
          <div className="w-16 h-[1.5px] bg-gold/40 mt-1" />
        </div>

        {/* 3-Column Split Grid matching input_file_0.png */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Column 1: Details & Hours */}
          <div className="lg:col-span-4 bg-warm-black border border-gold/20 rounded-2xl p-8 flex flex-col justify-between shadow-xl">
            <div className="flex flex-col gap-6">
              <h3 className="font-serif text-xl font-bold text-cream uppercase border-b border-gold/20 pb-3">
                AURELIA CAFÉ
              </h3>

              <div className="flex flex-col gap-4 text-xs font-light text-soft-beige/90">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{settings.address}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gold shrink-0" />
                  <a href={`tel:${settings.phone}`} className="hover:text-gold transition-colors">{settings.phone}</a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <a href={`mailto:${settings.email}`} className="hover:text-gold transition-colors">{settings.email}</a>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-white/5">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold text-gold">Opening Hours</span>
                    <span>{settings.openingHours.weekdays}</span>
                    <span>{settings.openingHours.weekends}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-4 pt-6 mt-6 border-t border-gold/15">
              <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-espresso border border-gold/30 text-gold hover:bg-gold hover:text-espresso transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-espresso border border-gold/30 text-gold hover:bg-gold hover:text-espresso transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={`https://wa.me/${settings.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-espresso border border-gold/30 text-gold hover:bg-gold hover:text-espresso transition-all">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Google Maps Frame */}
          <div className="lg:col-span-4 relative rounded-2xl overflow-hidden border border-gold/20 shadow-xl min-h-[340px] flex flex-col justify-end">
            <iframe
              title="Aurelia Cafe Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.879730030198!2d78.4068!3d17.4338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb96b026600001%3A0x286392095!2sJubilee%20Hills!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.6) invert(0.9) contrast(1.2)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
            />
            <div className="relative z-10 p-4 bg-espresso/90 backdrop-blur-md border-t border-gold/30 flex justify-center">
              <a
                href={settings.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-gold text-espresso font-semibold text-xs rounded uppercase tracking-wider hover:bg-gold-light transition-all flex items-center gap-2 shadow-md"
              >
                <MapPin className="w-3.5 h-3.5" /> Get Directions
              </a>
            </div>
          </div>

          {/* Column 3: Reserve a Table Form */}
          <div className="lg:col-span-4 bg-warm-black border border-gold/20 rounded-2xl p-8 shadow-xl flex flex-col justify-between">
            <h3 className="font-serif text-xl font-bold text-cream uppercase border-b border-gold/20 pb-3 mb-4">
              RESERVE A TABLE
            </h3>

            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center gap-3 py-10 text-cream">
                <CheckCircle2 className="w-12 h-12 text-gold animate-bounce" />
                <h4 className="font-serif text-xl font-bold">Table Reserved!</h4>
                <p className="text-xs text-soft-beige/80">We look forward to welcoming you at Aurelia Café.</p>
                <button onClick={() => setSubmitted(false)} className="mt-4 text-xs font-semibold text-gold underline uppercase">
                  Book Another Table
                </button>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="flex flex-col gap-3 text-xs">
                <div>
                  <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-espresso border border-gold/20 rounded px-3 py-2.5 text-cream placeholder-soft-beige/40 focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={e => setCustomerPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-espresso border border-gold/20 rounded px-3 py-2.5 text-cream placeholder-soft-beige/40 focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Date *</label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={e => setDate(e.target.value)}
                      className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-gold uppercase tracking-wider font-semibold mb-1">Time *</label>
                    <input
                      type="time"
                      required
                      value={time}
                      onChange={e => setTime(e.target.value)}
                      className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream focus:outline-none focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gold uppercase tracking-wider font-semibold mb-1">No. of Guests *</label>
                  <select
                    value={guestCount}
                    onChange={e => setGuestCount(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded px-3 py-2.5 text-cream focus:outline-none focus:border-gold"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="4">4 People</option>
                    <option value="6">6 People</option>
                    <option value="8">8+ Large Party</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-3 w-full py-3 bg-gold text-espresso font-semibold rounded uppercase tracking-wider hover:bg-gold-light transition-all shadow-md"
                >
                  {submitting ? 'Booking...' : 'BOOK NOW'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
