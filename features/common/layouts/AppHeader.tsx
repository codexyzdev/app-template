'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/features/common/layouts/Navbar';

export default function AppHeader({ initialDisplayName }: { initialDisplayName?: string | null }) {
  const pathname = usePathname();
  // Oculta el header en la página de login
  if (pathname.startsWith('/auth/login')) {
    return null;
  }
  return <Navbar initialDisplayName={initialDisplayName ?? null} />;

}