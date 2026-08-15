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
    <aside className="hidden lg:flex fixed left-8 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-5">
      <a
        href={settings.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('social_click', { platform: 'instagram' })}
        className="text-soft-beige/70 hover:text-gold transition-colors p-1.5 hover:scale-110 transform duration-300"
        aria-label="Instagram"
      >
        <Instagram className="w-4 h-4" />
      </a>

      <a
        href={settings.facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('social_click', { platform: 'facebook' })}
        className="text-soft-beige/70 hover:text-gold transition-colors p-1.5 hover:scale-110 transform duration-300"
        aria-label="Facebook"
      >
        <Facebook className="w-4 h-4" />
      </a>

      <a
        href={`https://wa.me/${settings.whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('whatsapp_click', { source: 'sidebar' })}
        className="text-soft-beige/70 hover:text-gold transition-colors p-1.5 hover:scale-110 transform duration-300"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
      </a>

      <div className="w-[1px] h-20 bg-gradient-to-b from-gold/40 via-gold/20 to-transparent mt-2" />
    </aside>
  );
}
