import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

type Body = {
  userId?: string;
  role?: string; // validación dinámica contra public.roles
};

export async function POST(req: Request) {
  const secretHeader = req.headers.get("x-admin-secret");
  const expectedSecret = process.env.ADMIN_ENDPOINT_SECRET;

  if (!expectedSecret) {
    return NextResponse.json(
      { error: "ADMIN_ENDPOINT_SECRET no configurada" },
      { status: 500 }
    );
  }

  if (!secretHeader || secretHeader !== expectedSecret) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const { userId, role } = body;
  if (!userId || !role) {
    return NextResponse.json(
      { error: "Parámetros inválidos: userId y role requeridos" },
      { status: 400 }
    );
  }

  try {
    const admin = createAdminClient();

    // 1) Validar que el rol exista en public.roles
    const { data: rolesData, error: rolesError } = await admin
      .from("roles")
      .select("slug")
      .eq("slug", role)
      .limit(1)
      .maybeSingle();
    if (rolesError) throw rolesError;
    if (!rolesData) {
      return NextResponse.json(
        { error: `El rol '${role}' no existe en public.roles` },
        { status: 400 }
      );
    }

    // 2) Actualizar app_metadata del usuario
    const { data: updUser, error: updErr } = await admin.auth.admin.updateUserById(userId, {
      app_metadata: { role },
    });
    if (updErr) throw updErr;

    // 3) Sincronizar profiles (upsert por si no existe)
    const { error: upsertErr } = await admin
      .from("profiles")
      .upsert({ id: userId, role }, { onConflict: "id" });
    if (upsertErr) throw upsertErr;

    return NextResponse.json({ ok: true, user: updUser.user }, { status: 200 });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Error inesperado";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}