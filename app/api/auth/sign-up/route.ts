import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

type Body = {
  name: string;
  email: string;
  phone?: string;
  role?: "seller" | "admin";
  password: string;
  registrationCode: string;
};

export async function POST(req: Request) {
  try {
    const signUpEnabled = process.env.NEXT_PUBLIC_SIGNUP_ENABLED === "true";
    if (!signUpEnabled) {
      return NextResponse.json(
        { error: "El registro de usuarios está deshabilitado actualmente." },
        { status: 403 }
      );
    }

    const SELLER_SECRET = process.env.SIGNUP_SECRET;
    const ADMIN_SECRET = process.env.SIGNUP_ADMIN_SECRET;
    if (!SELLER_SECRET && !ADMIN_SECRET) {
      return NextResponse.json(
        { error: "Registro no configurado. Falta SIGNUP_SECRET o SIGNUP_ADMIN_SECRET." },
        { status: 500 }
      );
    }

    const body = (await req.json()) as Partial<Body>;
    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const password = (body.password || "").trim();
    const phone = (body.phone || "").trim();
    const desiredRole = (body.role as Body["role"]) || "seller";
    const registrationCode = (body.registrationCode || "").trim();

    if (!name || !email || !password || !registrationCode) {
      return NextResponse.json(
        { error: "Datos incompletos: nombre, email, contraseña y código de registro son requeridos." },
        { status: 400 }
      );
    }

    let finalRole: "seller" | "admin" = "seller";
    // El código de registro controla quién puede crear usuarios y qué rol asignar.
    if (ADMIN_SECRET && registrationCode === ADMIN_SECRET && desiredRole === "admin") {
      finalRole = "admin";
    } else if (SELLER_SECRET && registrationCode === SELLER_SECRET) {
      finalRole = "seller";
    } else {
      return NextResponse.json(
        { error: "Código de registro inválido." },
        { status: 401 }
      );
    }

    // createClient() en entorno servidor es async; debemos esperar el cliente
    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          display_name: name,
          name,
          phone,
          role: finalRole,
        },
      },
    });
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      ok: true,
      role: finalRole,
      user: data.user ? { id: data.user.id, email: data.user.email } : null,
      requiresEmailConfirmation: !data.user,
      message: !data.user
        ? "Usuario creado. Revisa tu correo para confirmar la cuenta."
        : "Usuario creado correctamente.",
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Error inesperado";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}