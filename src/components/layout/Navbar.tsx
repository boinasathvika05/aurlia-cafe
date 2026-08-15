'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Coffee } from 'lucide-react';
import { RestaurantSettings } from '@/types';
import { trackEvent } from '@/lib/analytics';

interface NavbarProps {
  settings: RestaurantSettings;
}

export default function Navbar({ settings }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'MENU', href: '/menu' },
    { name: 'ABOUT', href: '/about' },
    { name: 'GALLERY', href: '/gallery' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-espresso/95 backdrop-blur-md py-4 border-b border-gold/15 shadow-xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 flex items-center justify-between">
        {/* Brand Logo matching input_file_0.png */}
        <Link href="/" className="flex flex-col items-center group">
          <span className="font-serif text-2xl font-bold tracking-[0.2em] text-cream uppercase group-hover:text-gold transition-colors">
            AURELIA
          </span>
          <span className="text-[9px] font-semibold tracking-[0.4em] text-gold uppercase -mt-1">
            CAFÉ
          </span>
        </Link>

        {/* Desktop Links matching input_file_0.png */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-xs font-semibold tracking-[0.2em] transition-colors relative py-1 uppercase ${
                  isActive ? 'text-gold' : 'text-cream/90 hover:text-gold'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button matching reference */}
        <div className="hidden md:block">
          <Link
            href="/reserve"
            onClick={() => trackEvent('reservation_created', { source: 'navbar' })}
            className="px-6 py-2.5 text-xs font-semibold tracking-[0.2em] text-espresso bg-gold hover:bg-gold-light transition-all duration-300 rounded-sm uppercase shadow-md shadow-gold/10"
          >
            RESERVE A TABLE
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-cream p-2 focus:outline-none"
          aria-label="Toggle Mobile Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-gold" /> : <Menu className="w-6 h-6 text-cream" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-espresso/98 backdrop-blur-xl z-40 p-8 flex flex-col items-center justify-center gap-8 animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-serif tracking-[0.2em] text-cream hover:text-gold uppercase"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/reserve"
            onClick={() => setMobileMenuOpen(false)}
            className="px-8 py-3 text-xs font-semibold tracking-[0.2em] text-espresso bg-gold hover:bg-gold-light transition-all rounded-sm uppercase mt-4"
          >
            RESERVE A TABLE
          </Link>
        </div>
      )}
    </header>
  );
}
