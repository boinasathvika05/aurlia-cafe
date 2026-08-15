'use client';

import React, { useState, useEffect } from 'react';
import { Reservation, ReservationStatus } from '@/types';
import { deleteReservation, getReservations, updateReservationStatus } from '@/lib/firebase/firestore';
import { formatDate, formatTime } from '@/lib/utils';
import { Check, X, Trash2, CheckCircle2, MessageCircle, AlertTriangle } from 'lucide-react';
import { generateWhatsAppReservationLink } from '@/lib/utils';

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [activeTab, setActiveTab] = useState<string>('ALL');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  useEffect(() => {
    getReservations().then(setReservations);
  }, []);

  const handleStatusChange = async (resId: string, status: ReservationStatus) => {
    await updateReservationStatus('aurelia', resId, status);
    setReservations(prev => prev.map(r => r.id === resId ? { ...r, status } : r));
  };

  const handleDelete = async (resId: string) => {
    await deleteReservation('aurelia', resId);
    setReservations(prev => prev.filter(r => r.id !== resId));
    setDeleteTargetId(null);
  };

  const filtered = reservations.filter(r => activeTab === 'ALL' ? true : r.status === activeTab);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-cream">Reservation Management</h1>
          <p className="text-xs text-soft-beige/70">Confirm, reject, or manage guest table booking requests.</p>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {['ALL', 'PENDING', 'CONFIRMED', 'REJECTED', 'CANCELLED', 'COMPLETED'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
                activeTab === tab
                  ? 'bg-gold text-espresso'
                  : 'bg-warm-black text-soft-beige/70 border border-gold/20 hover:border-gold'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Reservations Table */}
      <div className="bg-warm-black rounded-xl border border-gold/20 p-6 shadow-xl">
        {filtered.length === 0 ? (
          <p className="text-center text-xs text-soft-beige/60 py-12">No reservations found for status "{activeTab}".</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-gold uppercase text-[10px] tracking-wider">
                  <th className="py-3 px-4">Guest Name</th>
                  <th className="py-3 px-4">Contact Info</th>
                  <th className="py-3 px-4">Booking Slot</th>
                  <th className="py-3 px-4">Party Size</th>
                  <th className="py-3 px-4">Special Requests</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map(res => (
                  <tr key={res.id} className="hover:bg-espresso/50 transition-colors">
                    <td className="py-4 px-4 font-semibold text-cream">{res.customerName}</td>
                    <td className="py-4 px-4 text-soft-beige/90">
                      <div>{res.customerPhone}</div>
                      <div className="text-[10px] text-soft-beige/50">{res.customerEmail || 'No Email'}</div>
                    </td>
                    <td className="py-4 px-4 text-cream font-medium">
                      {formatDate(res.date)} at {formatTime(res.time)}
                    </td>
                    <td className="py-4 px-4 text-soft-beige/90">{res.guestCount} Guests</td>
                    <td className="py-4 px-4 text-soft-beige/70 max-w-xs truncate">
                      {res.specialRequest || '—'}
                    </td>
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
                        <a
                          href={generateWhatsAppReservationLink(
                            '919123456789',
                            'Aurelia Café',
                            res.customerName,
                            res.guestCount,
                            res.date,
                            res.time
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded bg-emerald-950 text-emerald-400 hover:bg-emerald-900 border border-emerald-700"
                          title="WhatsApp Guest"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>

                        {res.status === 'PENDING' && (
                          <>
                            <button
                              onClick={() => handleStatusChange(res.id, 'CONFIRMED')}
                              className="px-2.5 py-1 rounded bg-emerald-800 text-white text-[10px] font-semibold hover:bg-emerald-700 flex items-center gap-1"
                            >
                              <Check className="w-3 h-3" /> Confirm
                            </button>
                            <button
                              onClick={() => handleStatusChange(res.id, 'REJECTED')}
                              className="px-2.5 py-1 rounded bg-red-900 text-white text-[10px] font-semibold hover:bg-red-800 flex items-center gap-1"
                            >
                              <X className="w-3 h-3" /> Reject
                            </button>
                          </>
                        )}

                        {res.status === 'CONFIRMED' && (
                          <button
                            onClick={() => handleStatusChange(res.id, 'COMPLETED')}
                            className="px-2 py-1 rounded bg-blue-900 text-white text-[10px] font-semibold flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3 h-3" /> Complete
                          </button>
                        )}

                        <button
                          onClick={() => setDeleteTargetId(res.id)}
                          className="p-1.5 rounded bg-espresso text-red-400 hover:text-red-300 border border-red-900/50"
                          title="Delete Reservation"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Confirmation Modal for Destructive Delete */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/90 backdrop-blur-sm">
          <div className="bg-warm-black border border-red-800 rounded-2xl p-6 max-w-sm w-full flex flex-col gap-4 text-center">
            <AlertTriangle className="w-10 h-10 text-red-400 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-cream">Delete Reservation?</h3>
            <p className="text-xs text-soft-beige/70">
              This action cannot be undone. Are you sure you want to delete this reservation log?
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="flex-1 py-2 text-xs font-semibold bg-espresso border border-gold/20 rounded text-cream"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteTargetId)}
                className="flex-1 py-2 text-xs font-semibold bg-red-800 text-white rounded hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
