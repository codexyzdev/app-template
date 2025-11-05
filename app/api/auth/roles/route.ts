import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// GET /api/auth/roles
// Lista los roles disponibles desde public.roles como { value, label }
export async function GET() {
  try {
    const admin = createAdminClient();
    const { data, error } = await admin.from("roles").select("slug, label").order("slug", { ascending: true });
    if (error) throw error;
    const roles = (data ?? []).map((r: { slug: string; label: string }) => ({ value: r.slug, label: r.label }));
    return NextResponse.json({ roles }, { status: 200 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Error inesperado";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}