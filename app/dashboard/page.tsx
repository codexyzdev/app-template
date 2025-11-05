import { redirect } from "next/navigation";
import DashboardCard from "@/features/common/ui/DashboardCard";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  // Validar sesión con getUser para evitar falsos negativos en móviles
  const { data: userData, error } = await supabase.auth.getUser();
  if (error || !userData?.user) {
    redirect("/auth/login");
  }

  return (
    <main className="min-h-screen w-full">
      <div className="container mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-primary-black dark:text-primary-gold mb-6">
          Panel de control
        </h1>
        <p className="text-sm text-primary-black/70 dark:text-primary-gold/70 mb-8">
          Accede rápidamente a las secciones principales.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DashboardCard title="Clientes" href="/dashboard/customers" description="Gestión de clientes" />
          <DashboardCard title="Inventario" href="/dashboard/inventory" description="Productos" />
          <DashboardCard title="Financiamientos" href="/dashboard/loans" description="Gestión de financiamientos" />
          <DashboardCard title="Pagos pendientes" href="/dashboard/pending-payments" description="Gestión de pagos pendientes" />
          <DashboardCard title="Ingresos detallados" href="/dashboard/detailed-income" description="Ingresos detallados" />
        </div>
      </div>
    </main>
  );
}

// Componente extraído a components/DashboardCard