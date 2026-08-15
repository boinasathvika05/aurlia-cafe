'use client';

import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle, Navigation } from 'lucide-react';
import { RestaurantSettings } from '@/types';
import { generateWhatsAppReservationLink } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

interface VisitUsSectionProps {
  settings: RestaurantSettings;
}

export default function VisitUsSection({ settings }: VisitUsSectionProps) {
  const whatsappUrl = generateWhatsAppReservationLink(
    settings.whatsappNumber,
    settings.name,
    'Guest',
    2,
    new Date().toISOString().split('T')[0],
    '19:00'
  );

  return (
    <section className="bg-espresso text-cream py-24 px-6 lg:px-16 border-t border-gold/15 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Details */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-[11px] font-semibold tracking-[0.3em] text-gold uppercase">
              VISIT US
            </span>
            <h2 className="font-serif-headline text-4xl sm:text-5xl font-normal text-cream">
              Contact & Location
            </h2>
            <div className="w-16 h-[1.5px] bg-gold/40 mt-1" />
          </div>

          <div className="flex flex-col gap-6 text-sm text-soft-beige/90">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0 bg-warm-black">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">Address</span>
                <span className="font-light leading-relaxed">{settings.address}</span>
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0 bg-warm-black">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">Phone</span>
                  <a href={`tel:${settings.phone}`} className="font-light hover:text-gold transition-colors">
                    {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0 bg-warm-black">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">Email</span>
                  <a href={`mailto:${settings.email}`} className="font-light hover:text-gold transition-colors">
                    {settings.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center text-gold shrink-0 bg-warm-black">
                <Clock className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-wider text-gold font-semibold mb-1">Opening Hours</span>
                <span className="font-light">{settings.openingHours.weekdays}</span>
                <span className="font-light mt-0.5">{settings.openingHours.weekends}</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={settings.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('directions_click')}
              className="px-6 py-3.5 text-xs font-semibold tracking-wider text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase flex items-center gap-2"
            >
              <Navigation className="w-4 h-4" />
              GET DIRECTIONS
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'visit_us' })}
              className="px-6 py-3.5 text-xs font-semibold tracking-wider text-cream border border-gold/40 hover:border-gold hover:text-gold transition-all rounded-sm uppercase flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              CHAT ON WHATSAPP
            </a>
          </div>
        </div>

        {/* Right Column: Google Maps Embed Frame */}
        <div className="lg:col-span-6 relative aspect-square sm:aspect-[16/10] lg:aspect-square rounded-xl overflow-hidden border border-gold/30 shadow-2xl bg-warm-black">
          <iframe
            title="Aurelia Cafe Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.883907727192!2d78.406981!3d17.429402!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb913702580a37%3A0xd6efae812d4cf605!2sJubilee%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(0.6) contrast(1.2) opacity(0.85)' }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
