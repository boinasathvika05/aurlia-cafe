'use client';

import React from 'react';
import { Instagram, Facebook, MessageCircle } from 'lucide-react';
import { RestaurantSettings } from '@/types';
import { trackEvent } from '@/lib/analytics';

interface DesktopSocialSidebarProps {
  settings: RestaurantSettings;
}

export default function DesktopSocialSidebar({ settings }: DesktopSocialSidebarProps) {
  return (
    <aside className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-6 text-soft-beige/60">
      {/* Social Icons */}
      <a
        href={settings.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { platform: 'instagram' })}
        className="p-2 rounded-full hover:text-gold hover:bg-white/5 transition-all duration-300"
        aria-label="Instagram"
      >
        <Instagram className="w-4 h-4" />
      </a>

      <a
        href={settings.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { platform: 'facebook' })}
        className="p-2 rounded-full hover:text-gold hover:bg-white/5 transition-all duration-300"
        aria-label="Facebook"
      >
        <Facebook className="w-4 h-4" />
      </a>

      <a
        href={`https://wa.me/${settings.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { platform: 'whatsapp_sidebar' })}
        className="p-2 rounded-full hover:text-gold hover:bg-white/5 transition-all duration-300"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
      </a>

      {/* Decorative vertical line */}
      <div className="w-[1px] h-16 bg-gradient-to-b from-soft-beige/20 via-gold/40 to-transparent my-2" />
    </aside>
  );
}
