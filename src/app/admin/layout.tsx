'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  Utensils, 
  FolderTree, 
  Image as ImageIcon, 
  Star, 
  MessageSquare, 
  Settings, 
  QrCode, 
  BarChart3, 
  LogOut, 
  ChevronRight, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { auth } from '@/lib/firebase/client';
import { signOut } from 'firebase/auth';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Check local auth state or Firebase Auth user
    const checkAuth = () => {
      const isLocalAuth = localStorage.getItem('aurelia_admin_auth') === 'true';
      const currentUser = auth.currentUser;

      if (isLocalAuth || currentUser) {
        setAuthenticated(true);
      } else {
        if (pathname !== '/admin/login') {
          router.push('/admin/login');
        }
        setAuthenticated(false);
      }
    };
    checkAuth();
  }, [pathname, router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      // Ignore
    }
    localStorage.removeItem('aurelia_admin_auth');
    router.push('/admin/login');
  };

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (authenticated === null) {
    return (
      <div className="min-h-screen bg-espresso flex items-center justify-center text-gold">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
      </div>
    );
  }

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Reservations', href: '/admin/reservations', icon: CalendarCheck },
    { name: 'Menu Items', href: '/admin/menu', icon: Utensils },
    { name: 'Categories', href: '/admin/categories', icon: FolderTree },
    { name: 'Gallery', href: '/admin/gallery', icon: ImageIcon },
    { name: 'Reviews', href: '/admin/reviews', icon: Star },
    { name: 'Messages', href: '/admin/messages', icon: MessageSquare },
    { name: 'Restaurant Settings', href: '/admin/settings', icon: Settings },
    { name: 'Digital QR Menu', href: '/admin/qr', icon: QrCode },
    { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-espresso text-cream flex">
      {/* Sidebar */}
      <aside className="w-64 bg-warm-black border-r border-gold/15 flex flex-col justify-between shrink-0 hidden md:flex">
        <div>
          {/* Logo Header */}
          <div className="p-6 border-b border-gold/15 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border border-gold/60 flex items-center justify-center text-gold bg-espresso">
              <Utensils className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold tracking-wider text-cream">
                AURELIA CAFÉ
              </span>
              <span className="text-[10px] text-gold uppercase tracking-widest flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3 h-3" /> Admin Portal
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center justify-between px-3.5 py-2.5 rounded-md text-xs font-semibold tracking-wider transition-all',
                    isActive
                      ? 'bg-gold text-espresso shadow-md'
                      : 'text-soft-beige/80 hover:text-cream hover:bg-espresso/60'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-espresso" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-gold/15 flex flex-col gap-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-gold/80 hover:text-gold transition-colors"
          >
            <span>View Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-950/30 rounded-md transition-colors"
          >
            <div className="flex items-center gap-2">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-warm-black border-b border-gold/15 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="font-serif text-lg font-bold text-cream">
              {navItems.find(i => i.href === pathname)?.name || 'Admin Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-soft-beige/70">
              Role: <strong className="text-gold font-semibold">restaurant_admin</strong>
            </span>
            <button
              onClick={handleLogout}
              className="md:hidden p-2 text-red-400 hover:text-red-300"
              aria-label="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Mobile Horizontal Navigation bar */}
        <div className="md:hidden flex items-center gap-2 overflow-x-auto p-3 bg-warm-black border-b border-gold/15 scrollbar-none">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap',
                  isActive ? 'bg-gold text-espresso' : 'bg-espresso text-soft-beige/80'
                )}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        {/* Main Workspace */}
        <main className="p-6 lg:p-10 flex-grow overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
