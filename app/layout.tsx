import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppHeader from "@/features/common/layouts/AppHeader";
import { config } from "@/lib/constants/config";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3010";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: config.appName,
  description: config.appName,
  robots: "noindex, nofollow",
  metadataBase: new URL(defaultUrl),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Leer sesión de Supabase en el servidor para evitar flicker en el header
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const user = data.user;
  const meta = (user?.user_metadata || {}) as Record<string, any>;
  const initialDisplayName = user ? (meta.display_name || meta.name || user.email || null) : null;
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AppHeader initialDisplayName={initialDisplayName} />
        {children}
      </body>
    </html>
  );
}
