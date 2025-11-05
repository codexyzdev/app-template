"use client";

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import NavbarLogo from './components/NavbarLogo';
import DesktopNav from './components/DesktopNav';
import MobileDrawer from './components/MobileDrawer';

export default function Navbar({ initialDisplayName }: { initialDisplayName?: string | null }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [displayName, setDisplayName] = useState<string | null>(initialDisplayName ?? null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [authLoading, setAuthLoading] = useState(!initialDisplayName);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const supabase = createClient();
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user || null;
      if (user) {
        const meta = (user.user_metadata || {}) as Record<string, any>;
        const name = meta.display_name || meta.name || user.email || null;
        setDisplayName(name);
      } else {
        setDisplayName(null);
      }
      setAuthLoading(false);
    };
    init();
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user || null;
      if (user) {
        const meta = (user.user_metadata || {}) as Record<string, any>;
        const name = meta.display_name || meta.name || user.email || null;
        setDisplayName(name);
      } else {
        setDisplayName(null);
      }
    });
    return () => listener.subscription.unsubscribe();
  }, []);


  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setDisplayName(null);
    router.push('/auth/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm dark:bg-black dark:border-b dark:border-zinc-800">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4 relative">
        <NavbarLogo />

        <div className="md:hidden flex items-center gap-2">
          {pathname !== '/dashboard' && (
            <button 
              className="flex items-center p-2 rounded-md text-primary-black bg-primary-yellow/10 hover:bg-primary-yellow/20 dark:text-primary-gold dark:bg-primary-ochre/10 dark:hover:bg-primary-ochre/20 z-50"
              onClick={() => { if (pathname === '/') return; router.back(); }}
              aria-label="Volver atrás"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <button
            className="flex items-center p-2 rounded-md text-primary-black hover:bg-primary-yellow/20 dark:text-primary-gold dark:hover:bg-primary-ochre/20 z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        <DesktopNav pathname={pathname} displayName={displayName} authLoading={authLoading} onLogout={logout} />

      </div>
      <MobileDrawer
        isOpen={isMenuOpen}
        pathname={pathname}
        onClose={() => setIsMenuOpen(false)}
        displayName={displayName}
        authLoading={authLoading}
        onLogout={logout}
      />
    </header>
  );
}