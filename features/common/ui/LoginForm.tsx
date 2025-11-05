'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { config } from '@/lib/constants/config';
import { createClient } from '@/lib/supabase/client';

const SIGNUP_ENABLED = process.env.NEXT_PUBLIC_SIGNUP_ENABLED === 'true';

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem('remember_me') === 'true';
    } catch {
      return false;
    }
  });
  const [emailHint, setEmailHint] = useState<string | null>(null);
  const [passwordHint, setPasswordHint] = useState<string | null>(null);

  useEffect(() => {
    if (!email) setEmailHint(null);
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) setEmailHint('Ingresa un correo válido');
    else setEmailHint(null);
  }, [email]);

  useEffect(() => {
    if (!password) setPasswordHint(null);
    else if (password.length < 6) setPasswordHint('La contraseña debe tener al menos 6 caracteres');
    else setPasswordHint(null);
  }, [password]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      if (emailHint || passwordHint) {
        throw new Error('Revisa los campos del formulario');
      }
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await supabase.auth.getSession();
      try {
        localStorage.setItem('remember_me', remember ? 'true' : 'false');
      } catch {}
      router.push('/dashboard');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error al iniciar sesión';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };
  // Inicio de sesión privado: sin OAuth ni registro público.

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-primary-white to-primary-yellow/10 dark:from-primary-black dark:to-primary-ochre/20 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border bg-white/70 backdrop-blur-sm p-6 sm:p-7 shadow-lg dark:bg-zinc-900/70 dark:border-zinc-800">
        <div className="flex flex-col items-center mb-4">
          <Image src="/logo.webp" alt={`Logo ${config.appName}`} width={96} height={96} className="rounded-md" loading="eager" />
          <h1 className="mt-3 text-2xl text-center font-semibold text-primary-black dark:text-primary-gold">Bienvenido</h1>
          <p className="mt-1 text-sm text-primary-black/70 dark:text-primary-gold/70">Inicia sesión para acceder al panel</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-primary-black dark:text-primary-gold">Correo electrónico</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border px-3 py-3 text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700"
              placeholder="tu@correo.com"
              aria-describedby={emailHint ? 'email-hint' : undefined}
            />
            {emailHint && (
              <p id="email-hint" className="text-xs text-red-600 dark:text-red-400">{emailHint}</p>
            )}
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-primary-black dark:text-primary-gold">Contraseña</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-md border px-3 py-3 text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700 pr-10"
                placeholder="••••••••"
                aria-describedby={passwordHint ? 'password-hint' : undefined}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-xs text-primary-black hover:bg-primary-yellow/20 dark:text-primary-gold dark:hover:bg-primary-ochre/20"
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            {passwordHint && (
              <p id="password-hint" className="text-xs text-red-600 dark:text-red-400">{passwordHint}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-primary-black dark:text-primary-gold">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded border dark:border-zinc-700" />
              Recordarme en este dispositivo
            </label>
            {SIGNUP_ENABLED && (
              <a href="/auth/sign-up" className="text-sm font-medium text-primary-black hover:underline dark:text-primary-gold">
                Crear cuenta
              </a>
            )}
          </div>

          {error && (
            <div className="rounded-md border border-red-300 bg-red-50 p-2 text-sm text-red-700 dark:bg-red-950 dark:border-red-900" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary-black px-4 py-3 text-base font-medium text-primary-white hover:bg-primary-red disabled:opacity-60 dark:bg-primary-gold dark:text-primary-black dark:hover:bg-primary-ochre"
          >
            {loading && (
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
              </svg>
            )}
            {loading ? 'Entrando…' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}