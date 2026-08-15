'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import DesktopSocialSidebar from '@/components/layout/DesktopSocialSidebar';
import { RestaurantSettings } from '@/types';
import { createMessage, createReservation, getRestaurantSettings } from '@/lib/firebase/firestore';
import { MapPin, Phone, Mail, Clock, Send, Calendar, CheckCircle2 } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export default function ContactPage() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);

  // Reservation Form State
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resEmail, setResEmail] = useState('');
  const [resDate, setResDate] = useState('');
  const [resTime, setResTime] = useState('19:00');
  const [resGuests, setResGuests] = useState('2');
  const [resNotes, setResNotes] = useState('');
  const [resSubmitting, setResSubmitting] = useState(false);
  const [resSuccess, setResSuccess] = useState(false);

  // General Inquiry Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);

  useEffect(() => {
    getRestaurantSettings().then(setSettings);
  }, []);

  const handleReservationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resName || !resPhone || !resDate || !resTime) return;

    setResSubmitting(true);
    try {
      await createReservation(settings?.restaurantId, {
        customerName: resName,
        customerPhone: resPhone,
        customerEmail: resEmail,
        date: resDate,
        time: resTime,
        guestCount: parseInt(resGuests, 10),
        specialRequest: resNotes,
      });

      trackEvent('reservation_submitted', { name: resName, guestCount: resGuests });
      setResSuccess(true);
      setResName('');
      setResPhone('');
      setResEmail('');
      setResNotes('');
    } catch (e) {
      console.error('Reservation error:', e);
    } finally {
      setResSubmitting(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail || !contactMsg) return;

    setContactSubmitting(true);
    try {
      await createMessage(settings?.restaurantId, {
        name: contactName,
        email: contactEmail,
        phone: contactPhone,
        message: contactMsg,
      });

      trackEvent('contact_submitted', { name: contactName });
      setContactSuccess(true);
      setContactName('');
      setContactEmail('');
      setContactPhone('');
      setContactMsg('');
    } catch (e) {
      console.error('Contact error:', e);
    } finally {
      setContactSubmitting(false);
    }
  };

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

      {/* Header */}
      <section className="relative pt-36 pb-16 px-6 lg:px-16 text-center border-b border-gold/15 bg-gradient-to-b from-warm-black to-espresso">
        <div className="max-w-3xl mx-auto flex flex-col items-center gap-4">
          <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
            GET IN TOUCH
          </span>
          <h1 className="font-serif-headline text-5xl sm:text-6xl font-normal text-cream">
            Contact & Visit Us
          </h1>
          <div className="w-16 h-[1.5px] bg-gold/40 mt-1" />
        </div>
      </section>

      {/* 3-Column Layout matching visual reference */}
      <section className="py-20 px-6 lg:px-16 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Details */}
        <div className="lg:col-span-4 flex flex-col gap-8 bg-warm-black p-8 rounded-xl border border-gold/20 shadow-xl">
          <h3 className="font-serif text-2xl font-bold text-cream uppercase border-b border-gold/20 pb-4">
            Details
          </h3>

          <div className="flex flex-col gap-6 text-xs text-soft-beige/90">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-cream block uppercase text-[10px] tracking-wider text-gold mb-1">
                  Address
                </span>
                <span className="font-light leading-relaxed">{settings.address}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-cream block uppercase text-[10px] tracking-wider text-gold mb-1">
                  Phone
                </span>
                <a href={`tel:${settings.phone}`} className="font-light hover:text-gold">
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-cream block uppercase text-[10px] tracking-wider text-gold mb-1">
                  Email
                </span>
                <a href={`mailto:${settings.email}`} className="font-light hover:text-gold">
                  {settings.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-cream block uppercase text-[10px] tracking-wider text-gold mb-1">
                  Opening Hours
                </span>
                <span className="font-light block">{settings.openingHours.weekdays}</span>
                <span className="font-light block mt-0.5">{settings.openingHours.weekends}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Column: Interactive Google Map */}
        <div className="lg:col-span-4 rounded-xl overflow-hidden border border-gold/20 shadow-xl bg-warm-black min-h-[350px]">
          <iframe
            title="Aurelia Cafe Interactive Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.883907727192!2d78.406981!3d17.429402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb913702580a37%3A0xd6efae812d4cf605!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(0.5) opacity(0.9)' }}
            allowFullScreen={false}
            loading="lazy"
          />
        </div>

        {/* Right Column: Reservation Request Form */}
        <div className="lg:col-span-4 bg-warm-black p-8 rounded-xl border border-gold/20 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-2xl font-bold text-cream uppercase border-b border-gold/20 pb-4 mb-6">
              Reserve a Table
            </h3>

            {resSuccess ? (
              <div className="p-6 bg-espresso/80 border border-gold/40 rounded-lg text-center flex flex-col items-center gap-3 animate-fade-in">
                <CheckCircle2 className="w-10 h-10 text-gold" />
                <h4 className="font-serif text-xl text-cream font-bold">Request Received</h4>
                <p className="text-xs text-soft-beige/80 font-light leading-relaxed">
                  Your table reservation request has been submitted successfully! Our team will contact you shortly to confirm your booking.
                </p>
                <button
                  onClick={() => setResSuccess(false)}
                  className="mt-2 text-xs font-semibold text-gold underline uppercase tracking-wider"
                >
                  Make Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleReservationSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-gold tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={resName}
                    onChange={(e) => setResName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-espresso border border-gold/20 rounded-sm px-3 py-2 text-xs text-cream focus:outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-semibold text-gold tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={resPhone}
                    onChange={(e) => setResPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-espresso border border-gold/20 rounded-sm px-3 py-2 text-xs text-cream focus:outline-none focus:border-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-gold tracking-wider mb-1">
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={resDate}
                      onChange={(e) => setResDate(e.target.value)}
                      className="w-full bg-espresso border border-gold/20 rounded-sm px-3 py-2 text-xs text-cream focus:outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-semibold text-gold tracking-wider mb-1">
                      Time *
                    </label>
                    <select
                      value={resTime}
                      onChange={(e) => setResTime(e.target.value)}
                      className="w-full bg-espresso border border-gold/20 rounded-sm px-3 py-2 text-xs text-cream focus:outline-none focus:border-gold"
                    >
                      <option value="09:00">09:00 AM</option>
                      <option value="11:00">11:00 AM</option>
                      <option value="13:00">01:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                      <option value="19:00">07:00 PM</option>
                      <option value="20:30">08:30 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-semibold text-gold tracking-wider mb-1">
                    No. of Guests
                  </label>
                  <select
                    value={resGuests}
                    onChange={(e) => setResGuests(e.target.value)}
                    className="w-full bg-espresso border border-gold/20 rounded-sm px-3 py-2 text-xs text-cream focus:outline-none focus:border-gold"
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-semibold text-gold tracking-wider mb-1">
                    Special Request
                  </label>
                  <input
                    type="text"
                    value={resNotes}
                    onChange={(e) => setResNotes(e.target.value)}
                    placeholder="Corner window, birthday prep, etc."
                    className="w-full bg-espresso border border-gold/20 rounded-sm px-3 py-2 text-xs text-cream focus:outline-none focus:border-gold"
                  />
                </div>

                <button
                  type="submit"
                  disabled={resSubmitting}
                  className="w-full mt-2 py-3 text-xs font-semibold tracking-widest text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase flex items-center justify-center gap-2"
                >
                  {resSubmitting ? 'Submitting...' : 'REQUEST A TABLE'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* General Inquiry Form Section */}
      <section className="py-16 px-6 lg:px-16 bg-warm-black border-t border-gold/15">
        <div className="max-w-3xl mx-auto">
          <h3 className="font-serif text-3xl font-bold text-cream uppercase text-center mb-2">
            Send Us a Message
          </h3>
          <p className="text-xs text-center text-soft-beige/70 mb-8 font-light">
            Have questions about private dining, corporate catering, or feedback? Drop us a note.
          </p>

          {contactSuccess ? (
            <div className="p-6 bg-espresso border border-gold/30 rounded-lg text-center">
              <p className="text-xs text-gold">Thank you! Your message has been sent to our team.</p>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded-sm px-4 py-2.5 text-xs text-cream focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <input
                  type="email"
                  required
                  placeholder="Your Email *"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded-sm px-4 py-2.5 text-xs text-cream focus:outline-none focus:border-gold"
                />
              </div>
              <div className="sm:col-span-2">
                <input
                  type="tel"
                  placeholder="Phone Number (Optional)"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded-sm px-4 py-2.5 text-xs text-cream focus:outline-none focus:border-gold"
                />
              </div>
              <div className="sm:col-span-2">
                <textarea
                  rows={4}
                  required
                  placeholder="Your Message *"
                  value={contactMsg}
                  onChange={(e) => setContactMsg(e.target.value)}
                  className="w-full bg-espresso border border-gold/20 rounded-sm px-4 py-2.5 text-xs text-cream focus:outline-none focus:border-gold"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="px-8 py-3 text-xs font-semibold tracking-widest text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  {contactSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <Footer settings={settings} />
    </main>
  );
}
