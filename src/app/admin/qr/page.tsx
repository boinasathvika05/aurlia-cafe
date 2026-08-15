'use client';

import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import { Printer, Download, ExternalLink, QrCode as QrIcon } from 'lucide-react';

export default function AdminQrPage() {
  const [qrUrl, setQrUrl] = useState('');
  const [publicMenuUrl, setPublicMenuUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const targetUrl = window.location.origin + '/menu';
      setPublicMenuUrl(targetUrl);

      QRCode.toDataURL(targetUrl, {
        width: 400,
        margin: 2,
        color: { dark: '#0D0B09', light: '#F4EFE6' },
      })
        .then(setQrUrl)
        .catch(console.error);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!qrUrl) return;
    const a = document.createElement('a');
    a.href = qrUrl;
    a.download = 'aurelia-cafe-digital-qr-menu.png';
    a.click();
  };

  return (
    <div className="flex flex-col gap-8 max-w-2xl mx-auto items-center text-center">
      <div>
        <h1 className="font-serif text-3xl font-bold text-cream">Digital Table QR Menu</h1>
        <p className="text-xs text-soft-beige/70 mt-1">
          Print or download stable table QR codes pointing to your live digital menu.
        </p>
      </div>

      {/* Printable Poster Card */}
      <div className="bg-cream text-espresso p-8 sm:p-12 rounded-3xl border-2 border-gold shadow-2xl flex flex-col items-center gap-6 w-full max-w-md print:m-0 print:shadow-none">
        <div className="flex flex-col items-center gap-1">
          <span className="font-serif text-3xl font-bold tracking-widest text-warm-black uppercase">
            AURELIA CAFÉ
          </span>
          <span className="text-[10px] tracking-[0.2em] font-semibold text-gold-dark uppercase">
            SCAN FOR DIGITAL MENU
          </span>
        </div>

        {qrUrl && (
          <div className="p-4 bg-white rounded-2xl border border-soft-beige shadow-inner">
            <img src={qrUrl} alt="Digital Menu QR Code" className="w-64 h-64 object-contain" />
          </div>
        )}

        <div className="flex flex-col items-center gap-1">
          <p className="text-xs font-semibold text-warm-black">Place smartphone camera over QR code</p>
          <span className="text-[10px] text-stone-500 font-mono">{publicMenuUrl}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 print:hidden">
        <button
          onClick={handlePrint}
          className="px-6 py-3 bg-gold text-espresso font-semibold text-xs rounded uppercase tracking-wider flex items-center gap-2 hover:bg-gold-light transition-all"
        >
          <Printer className="w-4 h-4" /> Print Table Standee
        </button>

        <button
          onClick={handleDownload}
          className="px-6 py-3 border border-gold/40 text-gold font-semibold text-xs rounded uppercase tracking-wider flex items-center gap-2 hover:border-gold transition-all"
        >
          <Download className="w-4 h-4" /> Download PNG
        </button>

        <a
          href="/menu"
          target="_blank"
          className="px-6 py-3 border border-white/10 text-soft-beige/80 font-semibold text-xs rounded uppercase tracking-wider flex items-center gap-2 hover:text-cream"
        >
          <ExternalLink className="w-4 h-4" /> Test Public Menu
        </a>
      </div>
    </div>
  );
}
