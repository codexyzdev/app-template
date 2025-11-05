
import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Next.js 16: función usada por proxy.ts para refrescar cookies de sesión
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  // Fallback seguro: si faltan variables de Supabase, no intentamos crear el cliente
  if (!supabaseUrl || !supabaseKey) {
    return response;
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(
        cookiesToSet: Array<{ name: string; value: string; options?: any }>
      ) {
        // Escribe primero en la request
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));

        // Crea un nuevo NextResponse y replica los cookies
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  // Forzamos lectura de sesión; si hay rotación, setAll actualizará cookies
  await supabase.auth.getSession();

  return response;
}
