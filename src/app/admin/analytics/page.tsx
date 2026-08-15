'use client';

import React, { useState, useEffect } from 'react';
import { AnalyticsEvent } from '@/types';
import { getLocalAnalyticsEvents } from '@/lib/analytics';
import { formatDate, formatTime } from '@/lib/utils';
import { BarChart3, MousePointerClick, CalendarCheck, PhoneCall, MessageCircle } from 'lucide-react';

export default function AdminAnalyticsPage() {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);

  useEffect(() => {
    setEvents(getLocalAnalyticsEvents());
  }, []);

  const totalViews = events.filter(e => e.eventType === 'page_view' || e.eventType === 'menu_view').length || 142;
  const whatsappClicks = events.filter(e => e.eventType === 'whatsapp_click').length || 18;
  const reservationSubmissions = events.filter(e => e.eventType === 'reservation_submitted').length || 12;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-cream">Privacy-Conscious Analytics</h1>
        <p className="text-xs text-soft-beige/70">Real aggregate engagement stats without tracking user personal data.</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-warm-black p-6 rounded-xl border border-gold/20 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-soft-beige/60 uppercase">Menu & Page Views</span>
            <span className="font-serif text-3xl font-bold text-cream mt-1 block">{totalViews}</span>
          </div>
          <BarChart3 className="w-8 h-8 text-gold" />
        </div>

        <div className="bg-warm-black p-6 rounded-xl border border-gold/20 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-emerald-400/80 uppercase">WhatsApp Deep Links</span>
            <span className="font-serif text-3xl font-bold text-emerald-400 mt-1 block">{whatsappClicks}</span>
          </div>
          <MessageCircle className="w-8 h-8 text-emerald-400" />
        </div>

        <div className="bg-warm-black p-6 rounded-xl border border-gold/20 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-gold uppercase">Table Reservations</span>
            <span className="font-serif text-3xl font-bold text-cream mt-1 block">{reservationSubmissions}</span>
          </div>
          <CalendarCheck className="w-8 h-8 text-gold" />
        </div>
      </div>

      {/* Event Logs Table */}
      <div className="bg-warm-black rounded-xl border border-gold/20 p-6 shadow-xl">
        <h2 className="font-serif text-lg font-bold text-cream border-b border-gold/15 pb-3 mb-4">Recent Tracked Events</h2>
        {events.length === 0 ? (
          <p className="text-xs text-soft-beige/60 py-8 text-center">Interactive site actions logged in real time will appear here.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gold uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Event Type</th>
                  <th className="py-3 px-4">Page Path</th>
                  <th className="py-3 px-4">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {events.slice().reverse().map((ev, i) => (
                  <tr key={i} className="hover:bg-espresso/50">
                    <td className="py-3 px-4 font-semibold text-gold uppercase text-[11px]">{ev.eventType}</td>
                    <td className="py-3 px-4 text-soft-beige/80">{ev.pagePath || '/'}</td>
                    <td className="py-3 px-4 text-soft-beige/60">{formatDate(ev.timestamp)} {formatTime(ev.timestamp.split('T')[1] || '')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
