'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  CalendarCheck, 
  Clock, 
  Utensils, 
  TrendingUp, 
  Check, 
  X, 
  CheckCircle, 
  ArrowUpRight, 
  QrCode, 
  Plus, 
  MessageSquare
} from 'lucide-react';
import { MenuItem, Reservation, ReservationStatus } from '@/types';
import { getMenuItems, getReservations, updateReservationStatus } from '@/lib/firebase/firestore';
import { getLocalAnalyticsEvents } from '@/lib/analytics';
import { formatDate, formatTime } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [visitorCount, setVisitorCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const [resList, itemsList] = await Promise.all([
        getReservations(),
        getMenuItems(),
      ]);
      setReservations(resList);
      setMenuItems(itemsList);

      const events = getLocalAnalyticsEvents();
      const pageViews = events.filter(e => e.eventType === 'page_view').length;
      setVisitorCount(pageViews || 128);
      setLoading(false);
    }
    loadData();
  }, []);

  const handleStatusChange = async (resId: string, status: ReservationStatus) => {
    await updateReservationStatus('aurelia', resId, status);
    setReservations(prev => prev.map(r => r.id === resId ? { ...r, status } : r));
  };

  const pendingCount = reservations.filter(r => r.status === 'PENDING').length;
  const todayStr = new Date().toISOString().split('T')[0];
  const todayReservations = reservations.filter(r => r.date === todayStr || r.status === 'PENDING');

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-gold">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-warm-black p-6 rounded-2xl border border-gold/20 shadow-xl">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
            Welcome back, Admin
          </h1>
          <p className="text-xs text-soft-beige/70 font-light mt-1">
            Manage table bookings, digital menu items, reviews, and cafe settings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/menu"
            className="px-4 py-2 bg-gold text-espresso font-semibold text-xs rounded-md uppercase tracking-wider flex items-center gap-1.5 hover:bg-gold-light transition-all"
          >
            <Plus className="w-4 h-4" /> Add Item
          </Link>
          <Link
            href="/admin/qr"
            className="px-4 py-2 border border-gold/40 text-gold font-semibold text-xs rounded-md uppercase tracking-wider flex items-center gap-1.5 hover:border-gold transition-all"
          >
            <QrCode className="w-4 h-4" /> Print QR Menu
          </Link>
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-warm-black p-6 rounded-xl border border-gold/20 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[11px] font-semibold text-soft-beige/60 uppercase tracking-wider block">
              Today's Requests
            </span>
            <span className="font-serif text-3xl font-bold text-cream mt-1 block">
              {todayReservations.length}
            </span>
          </div>
          <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-espresso">
            <CalendarCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-warm-black p-6 rounded-xl border border-gold/20 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[11px] font-semibold text-amber-400/80 uppercase tracking-wider block">
              Pending Approvals
            </span>
            <span className="font-serif text-3xl font-bold text-amber-400 mt-1 block">
              {pendingCount}
            </span>
          </div>
          <div className="w-12 h-12 rounded-full border border-amber-500/40 flex items-center justify-center text-amber-400 bg-espresso">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-warm-black p-6 rounded-xl border border-gold/20 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[11px] font-semibold text-soft-beige/60 uppercase tracking-wider block">
              Active Menu Items
            </span>
            <span className="font-serif text-3xl font-bold text-cream mt-1 block">
              {menuItems.length}
            </span>
          </div>
          <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-espresso">
            <Utensils className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-warm-black p-6 rounded-xl border border-gold/20 flex items-center justify-between shadow-lg">
          <div>
            <span className="text-[11px] font-semibold text-soft-beige/60 uppercase tracking-wider block">
              Website Visits
            </span>
            <span className="font-serif text-3xl font-bold text-cream mt-1 block">
              {visitorCount}
            </span>
          </div>
          <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-espresso">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recent Reservations Section */}
      <div className="bg-warm-black rounded-2xl border border-gold/20 p-6 shadow-xl flex flex-col gap-6">
        <div className="flex items-center justify-between border-b border-gold/15 pb-4">
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-xl font-bold text-cream">
              Recent Table Reservations
            </h2>
            {pendingCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-amber-950 border border-amber-500 text-amber-400 text-[10px] font-bold">
                {pendingCount} Pending
              </span>
            )}
          </div>
          <Link
            href="/admin/reservations"
            className="text-xs font-semibold text-gold hover:underline flex items-center gap-1 uppercase tracking-wider"
          >
            View All <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {reservations.length === 0 ? (
          <p className="text-xs text-soft-beige/60 text-center py-8">No reservation requests logged yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gold uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Guest</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4">Guests</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {reservations.slice(0, 5).map((res) => (
                  <tr key={res.id} className="hover:bg-espresso/50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-cream">
                      {res.customerName}
                      {res.specialRequest && (
                        <span className="block text-[10px] text-soft-beige/60 font-light truncate max-w-xs">
                          Note: {res.specialRequest}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-soft-beige/80">
                      <div>{res.customerPhone}</div>
                      <div className="text-[10px] text-soft-beige/50">{res.customerEmail}</div>
                    </td>
                    <td className="py-4 px-4 text-cream font-medium">
                      {formatDate(res.date)} at {formatTime(res.time)}
                    </td>
                    <td className="py-4 px-4 text-soft-beige/90">{res.guestCount} Guests</td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                          res.status === 'CONFIRMED'
                            ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                            : res.status === 'PENDING'
                            ? 'bg-amber-950 text-amber-400 border border-amber-800 animate-pulse'
                            : res.status === 'REJECTED' || res.status === 'CANCELLED'
                            ? 'bg-red-950 text-red-400 border border-red-800'
                            : 'bg-blue-950 text-blue-400 border border-blue-800'
                        }`}
                      >
                        {res.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {res.status === 'PENDING' && (
                          <>
                            <button
                              onClick={() => handleStatusChange(res.id, 'CONFIRMED')}
                              className="p-1.5 rounded bg-emerald-900/60 text-emerald-300 hover:bg-emerald-800 border border-emerald-600 transition-colors"
                              title="Confirm Reservation"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleStatusChange(res.id, 'REJECTED')}
                              className="p-1.5 rounded bg-red-900/60 text-red-300 hover:bg-red-800 border border-red-600 transition-colors"
                              title="Reject Reservation"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        {res.status === 'CONFIRMED' && (
                          <button
                            onClick={() => handleStatusChange(res.id, 'COMPLETED')}
                            className="p-1.5 rounded bg-blue-900/60 text-blue-300 hover:bg-blue-800 border border-blue-600 transition-colors"
                            title="Mark Completed"
                          >
                            <CheckCircle className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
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
