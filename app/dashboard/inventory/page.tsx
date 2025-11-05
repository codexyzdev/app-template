import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function InventoryPage() {
  const supabase = await createClient();
  const { data: userData, error } = await supabase.auth.getUser();
  if (error || !userData?.user) {
    redirect("/auth/login");
  }

  return (
    <main className="min-h-screen w-full">
      <div className="container mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-primary-black dark:text-primary-gold mb-6">
          Inventario
        </h1>
        <p className="text-sm text-primary-black/70 dark:text-primary-gold/70 mb-8">
          Página de inventario (stub). Aquí administraremos productos, categorías y stock.
        </p>
      </div>
    </main>
  );
}