'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { RestaurantSettings } from '@/types';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

interface NavbarProps {
  settings: RestaurantSettings;
}

export default function Navbar({ settings }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'MENU', href: '/menu' },
    { name: 'ABOUT', href: '/about' },
    { name: 'GALLERY', href: '/gallery' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-5 px-6 lg:px-16',
        isScrolled
          ? 'bg-espresso/90 backdrop-blur-md border-b border-gold/15 py-4 shadow-xl'
          : 'bg-gradient-to-b from-espresso/80 via-espresso/40 to-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-gold/60 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-espresso transition-all duration-300">
            <UtensilsCrossed className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-widest text-cream group-hover:text-gold transition-colors">
              {settings.name || 'AURELIA CAFÉ'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'text-xs tracking-[0.2em] font-medium transition-all duration-300 relative py-1',
                  isActive
                    ? 'text-gold font-semibold'
                    : 'text-cream/80 hover:text-cream'
                )}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center gap-4">
          <Link
            href="/reserve"
            onClick={() => trackEvent('reservation_started', { source: 'navbar' })}
            className="px-5 py-2.5 text-xs font-semibold tracking-wider text-espresso bg-gold hover:bg-gold-light transition-all duration-300 rounded-sm shadow-md uppercase"
          >
            RESERVE A TABLE
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="md:hidden p-2 text-cream hover:text-gold transition-colors"
          aria-label={isMobileOpen ? 'Close Menu' : 'Open Menu'}
        >
          {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 top-[70px] bg-espresso/98 backdrop-blur-xl z-40 flex flex-col justify-between p-8 border-t border-gold/10 animate-fade-in">
          <div className="flex flex-col gap-6 pt-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={cn(
                    'text-lg tracking-[0.2em] font-serif font-medium py-2 border-b border-white/5 transition-colors',
                    isActive ? 'text-gold pl-2' : 'text-cream/90 hover:text-gold'
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 pb-8">
            <Link
              href="/reserve"
              onClick={() => trackEvent('reservation_started', { source: 'mobile_drawer' })}
              className="w-full text-center py-3.5 text-xs font-semibold tracking-widest text-espresso bg-gold rounded-sm uppercase"
            >
              RESERVE A TABLE
            </Link>
            <div className="text-center text-xs text-soft-beige/60 mt-4">
              {settings.phone} • {settings.email}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
