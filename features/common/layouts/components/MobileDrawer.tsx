"use client";

import Link from "next/link";
import Image from "next/image";
import { config } from "@/lib/constants/config";

type Props = {
  isOpen: boolean;
  pathname: string;
  onClose: () => void;
  displayName: string | null;
  authLoading: boolean;
  onLogout: () => Promise<void> | void;
};

export default function MobileDrawer({ isOpen, pathname, onClose, displayName, authLoading, onLogout }: Props) {
  return (
    <>
      <div
        className={`fixed inset-0 bg-linear-to-br from-primary-black/70 to-primary-ochre/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <div
        className={`fixed top-0 left-0 h-full w-3/4 max-w-xs bg-primary-white dark:bg-primary-black z-50 transform transition-transform duration-300 ease-in-out shadow-xl rounded-r-xl ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Encabezado del drawer */}
        <div className="p-5 border-b border-primary-gold dark:border-primary-ochre bg-linear-to-r from-primary-yellow/20 to-transparent dark:from-primary-ochre/20 rounded-tr-xl">
          <Link href="/dashboard" className="flex items-center space-x-2" onClick={onClose}>
            <Image src="/logo.webp" alt={`Logo ${config.appName}`} width={32} height={32} className="rounded-md" loading="eager" />
            <span className="text-lg font-bold text-primary-yellow">{config.appName}</span>
          </Link>
        </div>
        {/* Navegación móvil */}
        <nav className="flex flex-col p-4">
          <Link
            href="/dashboard"
            className="flex items-center space-x-3 text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white py-4 px-3 border-b border-primary-ochre/30 dark:border-primary-gold/30 hover:bg-primary-yellow/10 dark:hover:bg-primary-ochre/10 rounded-lg transition-all"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Inicio</span>
          </Link>

          <Link
            href="/dashboard/customers"
            className="flex items-center space-x-3 text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white py-4 px-3 border-b border-primary-ochre/30 dark:border-primary-gold/30 hover:bg-primary-yellow/10 dark:hover:bg-primary-ochre/10 rounded-lg mt-2 transition-all"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-3-3h-2m-4 5v-2a3 3 0 00-3-3H8m9-4a4 4 0 100-8 4 4 0 000 8zm-9 0a4 4 0 100-8 4 4 0 000 8z" />
            </svg>
            <span>Clientes</span>
          </Link>

          <Link
            href="/dashboard/inventory"
            className="flex items-center space-x-3 text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white py-4 px-3 border-b border-primary-ochre/30 dark:border-primary-gold/30 hover:bg-primary-yellow/10 dark:hover:bg-primary-ochre/10 rounded-lg mt-2 transition-all"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span>Inventario</span>
          </Link>

          <Link
            href="/dashboard/loans"
            className="flex items-center space-x-3 text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white py-4 px-3 hover:bg-primary-yellow/10 dark:hover:bg-primary-ochre/10 rounded-lg mt-2 transition-all"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 1.343-3 3h-2a5 5 0 015-5V4l4 3-4 3V9zM5 13h2a5 5 0 005 5v2l4-3-4-3v2a3 3 0 01-3-3H5z" />
            </svg>
            <span>Financiamientos</span>
          </Link>

          <Link
            href="/dashboard/pending-payments"
            className="flex items-center space-x-3 text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white py-4 px-3 hover:bg-primary-yellow/10 dark:hover:bg-primary-ochre/10 rounded-lg mt-2 transition-all"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2zm9-6l-2 2-2-2" />
            </svg>
            <span>Pagos pendientes</span>
          </Link>

          <Link
            href="/dashboard/detailed-income"
            className="flex items-center space-x-3 text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white py-4 px-3 hover:bg-primary-yellow/10 dark:hover:bg-primary-ochre/10 rounded-lg mt-2 transition-all"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.004 9.004 0 1020.945 13H17a4 4 0 01-4-4V3.055z" />
            </svg>
            <span>Reportes</span>
          </Link>

          <Link
            href="/getting-started"
            className="flex items-center space-x-3 text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white py-4 px-3 hover:bg-primary-yellow/10 dark:hover:bg-primary-ochre/10 rounded-lg mt-2 transition-all"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Getting Started</span>
          </Link>
        </nav>
        {/* Sección de usuario en móvil */}
        <div className="p-4 border-t border-primary-ochre/30 dark:border-primary-gold/30">
          {authLoading ? (
            <div className="h-8 w-full rounded-md bg-primary-yellow/10 dark:bg-primary-ochre/10 animate-pulse" />
          ) : displayName ? (
            <div className="flex flex-col gap-2">
              <span className="text-sm text-left text-primary-black dark:text-primary-gold">Hola, {displayName}</span>
              <button
                onClick={() => {
                  onClose();
                  onLogout();
                }}
                className="text-sm rounded-md px-3 py-2 bg-primary-yellow text-primary-black hover:bg-primary-yellow/90 dark:bg-primary-gold dark:text-primary-black dark:hover:bg-primary-ochre"
              >
                Cerrar sesión
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}