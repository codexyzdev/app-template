"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

type Props = {
  pathname: string;
  displayName: string | null;
  authLoading: boolean;
  onLogout: () => Promise<void> | void;
};

export default function DesktopNav({ pathname, displayName, authLoading, onLogout }: Props) {
  const router = useRouter();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (!isUserMenuOpen) return;
      const el = userMenuRef.current;
      if (el && e.target instanceof Node && !el.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsUserMenuOpen(false);
    };
    document.addEventListener("mousedown", handleDocumentClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isUserMenuOpen]);

  return (
    <div className="hidden md:flex items-center gap-6">
      <nav className="flex items-center gap-6">
        <button
          className="text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white"
          onClick={() => router.push("/dashboard")}
        >
          Inicio
        </button>
        <button
          className="text-primary-black hover:text-primary-red dark:text-primary-gold dark:hover:text-primary-white"
          onClick={() => router.push("/getting-started")}
        >
          Getting Started
        </button>
        {pathname !== "/dashboard" && (
          <button
            className="flex items-center p-2 rounded-md text-primary-black bg-primary-yellow/10 hover:bg-primary-yellow/20 dark:text-primary-gold dark:bg-primary-ochre/10 dark:hover:bg-primary-ochre/20"
            onClick={() => {
              if (pathname === "/") return;
              router.back();
            }}
            aria-label="Volver atrás"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
      </nav>
      {authLoading ? (
        <div className="h-8 min-w-[160px] rounded-md bg-primary-yellow/10 dark:bg-primary-ochre/10 animate-pulse" />
      ) : displayName ? (
        <div ref={userMenuRef} className="relative" onMouseEnter={() => setIsUserMenuOpen(true)}>
          <button
            onClick={() => setIsUserMenuOpen((v) => !v)}
            className="text-sm text-primary-black dark:text-primary-gold hover:text-primary-red dark:hover:text-primary-white"
            aria-haspopup="menu"
            aria-expanded={isUserMenuOpen}
          >
            Hola, {displayName}
          </button>
          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-40 rounded-md border bg-white shadow-lg dark:bg-zinc-900 dark:border-zinc-800">
              <button
                onClick={onLogout}
                className="w-full text-left text-sm px-3 py-2 hover:bg-primary-yellow/20 dark:hover:bg-primary-ochre/20"
              >
                Cerrar sesión
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}