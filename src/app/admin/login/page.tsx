'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, Mail, UtensilsCrossed, ArrowRight, AlertCircle } from 'lucide-react';
import { auth } from '@/lib/firebase/client';
import { signInWithEmailAndPassword } from 'firebase/auth';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Production Firebase Authentication
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      if (userCredential.user) {
        localStorage.setItem('aurelia_admin_auth', 'true');
        router.push('/admin');
      }
    } catch (firebaseErr: any) {
      console.error('Firebase Auth error:', firebaseErr);
      setError(
        firebaseErr.message || 'Invalid admin credentials or account not authorized.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-espresso text-cream flex flex-col justify-center items-center p-6 relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-warm-black border border-gold/25 rounded-2xl p-8 sm:p-10 shadow-2xl z-10">
        <div className="flex flex-col items-center gap-3 text-center mb-8">
          <div className="w-12 h-12 rounded-full border border-gold/50 flex items-center justify-center text-gold bg-espresso">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <h1 className="font-serif-headline text-3xl font-bold text-cream">
            AURELIA CAFÉ
          </h1>
          <p className="text-xs text-gold uppercase tracking-widest font-semibold">
            Restaurant Management Platform
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-950/60 border border-red-800 text-red-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-soft-beige/80 font-semibold mb-2">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/70" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@yourrestaurant.com"
                className="w-full bg-espresso border border-gold/20 rounded-md pl-10 pr-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-soft-beige/80 font-semibold mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gold/70" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-espresso border border-gold/20 rounded-md pl-10 pr-4 py-3 text-xs text-cream focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full py-3.5 text-xs font-semibold tracking-widest text-espresso bg-gold hover:bg-gold-light transition-all rounded-md uppercase flex items-center justify-center gap-2 shadow-lg shadow-gold/10"
          >
            {loading ? 'Authenticating...' : 'LOGIN TO DASHBOARD'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[11px] text-soft-beige/50">
            Secure Authentication via Firebase Auth SDK
          </p>
          <Link href="/" className="inline-block mt-4 text-xs text-soft-beige/60 hover:text-gold transition-colors">
            ← Return to Aurelia Café Website
          </Link>
        </div>
      </div>
    </div>
  );
}
