import { updateSession } from "@/lib/supabase/middleware";
import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function proxy(request: NextRequest) {
  const url = new URL(request.url);
  const signupEnabled =
    process.env.NEXT_PUBLIC_SIGNUP_ENABLED === "true" ||
    process.env.SIGNUP_ENABLED === "true";

  // Desactiva la página de registro cuando la bandera esté deshabilitada
  if (url.pathname.startsWith("/auth/sign-up")) {
    // Si el registro está deshabilitado, redirige al login
    if (!signupEnabled) {
      return NextResponse.redirect(new URL("/auth/login", url));
    }
    // Con registro habilitado, permite acceso a cualquier usuario (autenticado o no)
    return await updateSession(request);
  }

  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - _next/* (todas las rutas internas de Next.js)
     * - __nextjs/* (endpoints de desarrollo de Next.js 16)
     * - favicon.ico (favicon file)
     * - images - .svg, .png, .jpg, .jpeg, .gif, .webp
     * - fonts - .woff, .woff2, .ttf
     * Feel free to modify this pattern to include more paths.
     */
    "/((?!_next|__nextjs|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|woff|woff2|ttf)$).*)",
  ],
};
