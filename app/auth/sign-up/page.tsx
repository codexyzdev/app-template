"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { config } from "@/lib/constants/config";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { ROLE_OPTIONS } from "@/features/users/types/user.types";

export default function SignUpPage() {
  const router = useRouter();
  const signUpEnabled = process.env.NEXT_PUBLIC_SIGNUP_ENABLED === "true";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("seller");
  const [roleOptions, setRoleOptions] = useState<typeof ROLE_OPTIONS>(ROLE_OPTIONS);
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [registrationCode, setRegistrationCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Cargar roles dinámicamente desde /api/auth/roles (dentro del componente)
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/auth/roles");
        if (!res.ok) return;
        const json = await res.json();
        const fetched = Array.isArray(json.roles) ? json.roles : [];
        if (!cancelled && fetched.length) {
          setRoleOptions(fetched);
          // Si el rol actual no está en las opciones, reestablecer a seller
          const values = new Set(fetched.map((r: { value: string }) => r.value));
          if (!values.has(role)) setRole("seller");
        }
      } catch {
        // Fallback silencioso: mantener ROLE_OPTIONS
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!signUpEnabled) {
      setError("El registro de usuarios está deshabilitado actualmente.");
      return;
    }
    if (password !== repeatPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, role, password, registrationCode }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Error al crear usuario");
      setSuccess(json?.message || "Usuario creado correctamente. Ahora puedes iniciar sesión.");
      // Redirige al login tras unos segundos
      setTimeout(() => router.push("/auth/login"), 1500);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Error al crear usuario";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary-white dark:bg-primary-black px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl rounded-lg border bg-white p-6 sm:p-8 lg:p-10 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
        {/* Marca acorde al Header */}
        <div className="flex items-center justify-center md:justify-start space-x-3 mb-4">
          <Image
            src="/logo.webp"
            alt={`Logo ${config.appName}`}
            width={40}
            height={40}
            className="rounded-md"
            loading="eager"
          />
          <span className="text-xl font-bold text-primary-yellow">{config.appName}</span>
        </div>
        <h1 className="mb-2 text-2xl md:text-3xl font-semibold text-primary-black dark:text-primary-gold text-center md:text-left">Crear cuenta</h1>
        {signUpEnabled ? (
          <>
            <p className="mb-6 text-sm md:text-base text-primary-black/70 dark:text-primary-gold/70 text-center md:text-left">
              Completa tus datos para registrarte.
            </p>
            <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-primary-black dark:text-primary-gold">
                  Nombre
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm md:text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="Tu nombre"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-primary-black dark:text-primary-gold">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm md:text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="tu@correo.com"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-primary-black dark:text-primary-gold">
                  Teléfono
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm md:text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="Ej. +58 123 456 789"
                />
              </div>
              {/* Código de registro para controlar cuándo se permite crear usuarios */}
              <div className="space-y-2">
                <label htmlFor="code" className="text-sm font-medium text-primary-black dark:text-primary-gold">
                  Código de registro
                </label>
                <input
                  id="code"
                  type="text"
                  required
                  value={registrationCode}
                  onChange={(e) => setRegistrationCode(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm md:text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="Ingresa el código provisto por el administrador"
                />
                <p className="text-xs text-primary-black/60 dark:text-primary-gold/60">
                  Solo se crearán cuentas con un código válido. Para cuentas admin, usa el código de administrador.
                </p>
              </div>
              <div className="space-y-2">
                <label htmlFor="role" className="text-sm font-medium text-primary-black dark:text-primary-gold">
                  Rol
                </label>
                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm md:text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700"
                >
                  {roleOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
                <p className="text-xs text-primary-black/60 dark:text-primary-gold/60">
                  Nota: el rol seleccionado se aplicará solo si el código corresponde; de lo contrario se asignará "seller".
                </p>
              </div>
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-primary-black dark:text-primary-gold">
                  Contraseña
                </label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm md:text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="repeat" className="text-sm font-medium text-primary-black dark:text-primary-gold">
                  Repetir contraseña
                </label>
                <input
                  id="repeat"
                  type="password"
                  required
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                  className="w-full rounded-md border px-3 py-2 text-sm md:text-base outline-none focus:ring-2 focus:ring-primary-yellow dark:bg-zinc-800 dark:border-zinc-700"
                  placeholder="••••••••"
                />
              </div>
              {error && (
                <div className="sm:col-span-2 rounded-md border border-red-300 bg-red-50 p-2 text-sm text-red-700 dark:bg-red-950 dark:border-red-900">
                  {error}
                </div>
              )}
              {success && (
                <div className="sm:col-span-2 rounded-md border border-green-300 bg-green-50 p-2 text-sm text-green-700 dark:bg-green-950 dark:border-green-900">
                  {success}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="sm:col-span-2 inline-flex w-full items-center justify-center rounded-md bg-primary-black px-3 py-2 text-sm md:text-base font-medium text-primary-white hover:bg-primary-red disabled:opacity-60 dark:bg-primary-gold dark:text-primary-black dark:hover:bg-primary-ochre"
              >
                {loading ? "Creando…" : "Crear usuario"}
              </button>
            </form>
          </>
        ) : (
          <div className="mb-6 sm:col-span-2 rounded-md border border-yellow-300 bg-yellow-50 p-3 text-sm text-primary-black dark:bg-yellow-950 dark:border-yellow-900 dark:text-primary-gold">
            El registro de nuevos usuarios está deshabilitado temporalmente.
            <div className="mt-3">
              <Link href="/auth/login" className="text-primary-red hover:underline">Ir al inicio de sesión</Link>
            </div>
          </div>
        )}
        

        <p className="mt-4 text-xs text-primary-black/60 dark:text-primary-gold/60 text-center md:text-left">
          ¿Ya tienes cuenta? {" "}
          <Link href="/auth/login" className="text-primary-red hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}