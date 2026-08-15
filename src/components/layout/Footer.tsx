'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, MessageCircle, MapPin, Phone, Mail, Clock, Lock } from 'lucide-react';
import { RestaurantSettings } from '@/types';

interface FooterProps {
  settings: RestaurantSettings;
}

export default function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-[#080605] border-t border-gold/15 text-soft-beige/80 pt-16 pb-8 px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/5">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="font-serif text-2xl font-bold tracking-widest text-cream hover:text-gold transition-colors">
            {settings.name || 'AURELIA CAFÉ'}
          </Link>
          <p className="text-xs leading-relaxed text-soft-beige/70">
            {settings.description}
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-espresso transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={settings.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-espresso transition-all"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href={`https://wa.me/${settings.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-espresso transition-all"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-serif text-sm tracking-widest text-cream uppercase font-semibold border-b border-gold/20 pb-2">
            Navigation
          </h4>
          <ul className="flex flex-col gap-2 text-xs">
            <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link href="/menu" className="hover:text-gold transition-colors">Menu & QR Digital Menu</Link></li>
            <li><Link href="/about" className="hover:text-gold transition-colors">Our Story & Philosophy</Link></li>
            <li><Link href="/gallery" className="hover:text-gold transition-colors">Gallery & Ambience</Link></li>
            <li><Link href="/contact" className="hover:text-gold transition-colors">Contact & Visit Us</Link></li>
            <li><Link href="/reserve" className="hover:text-gold transition-colors">Reserve a Table</Link></li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div className="flex flex-col gap-3">
          <h4 className="font-serif text-sm tracking-widest text-cream uppercase font-semibold border-b border-gold/20 pb-2">
            Hours of Operation
          </h4>
          <div className="flex items-start gap-3 text-xs leading-relaxed">
            <Clock className="w-4 h-4 text-gold shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-cream">{settings.openingHours.weekdays}</p>
              <p className="font-medium text-cream mt-1">{settings.openingHours.weekends}</p>
            </div>
          </div>
        </div>

        {/* Location & Contact */}
        <div className="flex flex-col gap-3">
          <h4 className="font-serif text-sm tracking-widest text-cream uppercase font-semibold border-b border-gold/20 pb-2">
            Find Us
          </h4>
          <div className="flex flex-col gap-2.5 text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>{settings.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold shrink-0" />
              <a href={`tel:${settings.phone}`} className="hover:text-gold">{settings.phone}</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold shrink-0" />
              <a href={`mailto:${settings.email}`} className="hover:text-gold">{settings.email}</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-soft-beige/50 gap-4">
        <p>© {new Date().getFullYear()} {settings.name}. All rights reserved. Premium Restaurant Platform.</p>
        <div className="flex items-center gap-6">
          <Link href="/admin/login" className="flex items-center gap-1.5 hover:text-gold transition-colors">
            <Lock className="w-3 h-3 text-gold" /> Admin Dashboard
          </Link>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
