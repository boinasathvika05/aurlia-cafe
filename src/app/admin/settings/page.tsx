'use client';

import React, { useState, useEffect } from 'react';
import { RestaurantSettings } from '@/types';
import { getRestaurantSettings, updateRestaurantSettings } from '@/lib/firebase/firestore';
import { Save, CheckCircle2 } from 'lucide-react';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    getRestaurantSettings().then(setSettings);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setSaving(true);
    try {
      await updateRestaurantSettings('aurelia', settings);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  if (!settings) {
    return (
      <div className="flex items-center justify-center py-20 text-gold">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-cream">Restaurant Settings & Branding</h1>
          <p className="text-xs text-soft-beige/70">Update cafe details, social links, opening hours, and SEO metadata.</p>
        </div>

        {savedSuccess && (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-semibold rounded">
            <CheckCircle2 className="w-4 h-4" /> Settings Saved!
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="bg-warm-black border border-gold/20 rounded-2xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl text-xs">
        {/* Basic Brand Info */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-base font-bold text-gold uppercase border-b border-gold/20 pb-2">
            Brand Identity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-cream uppercase font-semibold mb-1">Restaurant Name *</label>
              <input
                type="text"
                required
                value={settings.name}
                onChange={e => setSettings({ ...settings, name: e.target.value })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>

            <div>
              <label className="block text-cream uppercase font-semibold mb-1">Tagline</label>
              <input
                type="text"
                value={settings.tagline}
                onChange={e => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>
          </div>

          <div>
            <label className="block text-cream uppercase font-semibold mb-1">Brand Description</label>
            <textarea
              rows={2}
              value={settings.description}
              onChange={e => setSettings({ ...settings, description: e.target.value })}
              className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
            />
          </div>
        </div>

        {/* Contact & Location */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-base font-bold text-gold uppercase border-b border-gold/20 pb-2">
            Contact & Location
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-cream uppercase font-semibold mb-1">Phone Number *</label>
              <input
                type="text"
                required
                value={settings.phone}
                onChange={e => setSettings({ ...settings, phone: e.target.value })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>

            <div>
              <label className="block text-cream uppercase font-semibold mb-1">WhatsApp Number (e.g. 919123456789) *</label>
              <input
                type="text"
                required
                value={settings.whatsappNumber}
                onChange={e => setSettings({ ...settings, whatsappNumber: e.target.value })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>

            <div>
              <label className="block text-cream uppercase font-semibold mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={settings.email}
                onChange={e => setSettings({ ...settings, email: e.target.value })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>
          </div>

          <div>
            <label className="block text-cream uppercase font-semibold mb-1">Physical Address *</label>
            <input
              type="text"
              required
              value={settings.address}
              onChange={e => setSettings({ ...settings, address: e.target.value })}
              className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
            />
          </div>

          <div>
            <label className="block text-cream uppercase font-semibold mb-1">Google Maps Directions URL</label>
            <input
              type="url"
              value={settings.googleMapsUrl}
              onChange={e => setSettings({ ...settings, googleMapsUrl: e.target.value })}
              className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
            />
          </div>
        </div>

        {/* Opening Hours */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-base font-bold text-gold uppercase border-b border-gold/20 pb-2">
            Opening Hours
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-cream uppercase font-semibold mb-1">Weekdays (Mon - Fri)</label>
              <input
                type="text"
                value={settings.openingHours.weekdays}
                onChange={e => setSettings({ ...settings, openingHours: { ...settings.openingHours, weekdays: e.target.value } })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>

            <div>
              <label className="block text-cream uppercase font-semibold mb-1">Weekends (Sat - Sun)</label>
              <input
                type="text"
                value={settings.openingHours.weekends}
                onChange={e => setSettings({ ...settings, openingHours: { ...settings.openingHours, weekends: e.target.value } })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>
          </div>
        </div>

        {/* Social Links & SEO */}
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-base font-bold text-gold uppercase border-b border-gold/20 pb-2">
            Social Media & SEO Metadata
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-cream uppercase font-semibold mb-1">Instagram URL</label>
              <input
                type="url"
                value={settings.instagramUrl}
                onChange={e => setSettings({ ...settings, instagramUrl: e.target.value })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>

            <div>
              <label className="block text-cream uppercase font-semibold mb-1">Facebook URL</label>
              <input
                type="url"
                value={settings.facebookUrl}
                onChange={e => setSettings({ ...settings, facebookUrl: e.target.value })}
                className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
              />
            </div>
          </div>

          <div>
            <label className="block text-cream uppercase font-semibold mb-1">SEO Title</label>
            <input
              type="text"
              value={settings.seoTitle}
              onChange={e => setSettings({ ...settings, seoTitle: e.target.value })}
              className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
            />
          </div>

          <div>
            <label className="block text-cream uppercase font-semibold mb-1">SEO Description</label>
            <textarea
              rows={2}
              value={settings.seoDescription}
              onChange={e => setSettings({ ...settings, seoDescription: e.target.value })}
              className="w-full bg-espresso border border-gold/20 rounded px-3 py-2 text-cream"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="mt-4 py-3.5 bg-gold text-espresso font-semibold text-xs rounded uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-gold-light transition-all shadow-lg"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving Changes...' : 'Save All Settings'}
        </button>
      </form>
    </div>
  );
}
