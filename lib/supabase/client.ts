
import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const createClient = () => {
  // Fallback seguro: si no hay variables de Supabase, devolver un cliente simulado
  if (!supabaseUrl || !supabaseKey) {
    return {
      auth: {
        async getSession() {
          return { data: { session: null }, error: null };
        },
        onAuthStateChange() {
          return { data: { subscription: { unsubscribe() {} } } } as any;
        },
        async signOut() {
          return { error: null } as any;
        },
      },
    } as any;
  }
  return createBrowserClient(supabaseUrl!, supabaseKey!);
};
