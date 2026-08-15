'use client';

import React, { useState, useEffect } from 'react';
import { ContactMessage } from '@/types';
import { getMessages, updateMessageStatus } from '@/lib/firebase/firestore';
import { formatDate } from '@/lib/utils';
import { Mail, Phone, CheckCircle, Archive } from 'lucide-react';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  useEffect(() => {
    getMessages().then(setMessages);
  }, []);

  const handleStatus = async (msgId: string, status: ContactMessage['status']) => {
    await updateMessageStatus('aurelia', msgId, status);
    setMessages(prev => prev.map(m => m.id === msgId ? { ...m, status } : m));
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-cream">Customer Messages & Inquiries</h1>
        <p className="text-xs text-soft-beige/70">View website contact form submissions.</p>
      </div>

      <div className="bg-warm-black rounded-xl border border-gold/20 p-6 shadow-xl">
        {messages.length === 0 ? (
          <p className="text-center text-xs text-soft-beige/60 py-12">No contact messages received yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`p-5 rounded-xl border transition-all ${
                  msg.status === 'NEW'
                    ? 'bg-espresso border-gold/40 shadow-lg'
                    : 'bg-espresso/40 border-white/5 opacity-80'
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-white/5 pb-3 mb-3">
                  <div>
                    <h3 className="font-serif text-base font-bold text-cream">{msg.name}</h3>
                    <div className="flex items-center gap-4 text-xs text-soft-beige/70 mt-1">
                      <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-gold" /> {msg.email}</span>
                      {msg.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-gold" /> {msg.phone}</span>}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-soft-beige/40 mr-2">{formatDate(msg.createdAt)}</span>
                    {msg.status === 'NEW' && (
                      <button
                        onClick={() => handleStatus(msg.id, 'READ')}
                        className="px-2.5 py-1 rounded bg-gold text-espresso text-[10px] font-semibold uppercase flex items-center gap-1"
                      >
                        <CheckCircle className="w-3 h-3" /> Mark Read
                      </button>
                    )}
                    {msg.status !== 'ARCHIVED' && (
                      <button
                        onClick={() => handleStatus(msg.id, 'ARCHIVED')}
                        className="p-1 rounded bg-warm-black text-soft-beige/60 hover:text-cream border border-white/10"
                        title="Archive Message"
                      >
                        <Archive className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-xs text-soft-beige/90 leading-relaxed">{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
