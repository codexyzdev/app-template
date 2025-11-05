import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function ProtectedPage() {
  const supabase = await createClient();
  const { data: userData, error } = await supabase.auth.getUser();

  if (error || !userData?.user) {
    redirect("/auth/login");
  }
  const user = userData.user;
  const role =
    (user.app_metadata as Record<string, unknown>)?.role ??
    (user.user_metadata as Record<string, unknown>)?.role ??
    "seller";

  return (
    <div className="flex-1 w-full flex flex-col gap-6 p-6">
      <div className="rounded-md bg-zinc-100 p-3 text-sm dark:bg-zinc-900">
        Esta página está protegida. Estás autenticado.
      </div>
      <div>
        <h2 className="text-lg font-semibold mb-2">Tu usuario</h2>
        <div className="text-sm mb-2">Rol: <span className="font-semibold">{String(role)}</span></div>
        <pre className="text-xs rounded border p-3 max-h-64 overflow-auto dark:border-zinc-800">
          {JSON.stringify(user, null, 2)}
        </pre>
      </div>
    </div>
  );
}