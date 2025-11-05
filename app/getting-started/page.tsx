import { config } from "@/lib/constants/config";

export default function GettingStartedPage() {
  return (
    <main className="min-h-screen w-full">
      <div className="container mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold text-primary-black dark:text-primary-gold mb-4">
          {config.appName}: Getting Started
        </h1>
        <p className="text-sm text-primary-black/70 dark:text-primary-gold/70 mb-6">
          Esta página está pensada como guía rápida para iniciar nuevos proyectos usando esta plantilla, sin necesidad de configurar variables de entorno inmediatamente.
        </p>

        <section className="space-y-4">
          <div className="rounded-lg border p-4 dark:border-zinc-700">
            <h2 className="font-semibold text-primary-black dark:text-primary-gold mb-2">Pasos básicos</h2>
            <ol className="list-decimal pl-6 space-y-2 text-sm text-primary-black/80 dark:text-primary-gold/80">
              <li>Actualiza el nombre de la app con la variable NEXT_PUBLIC_APP_NAME (opcional, ya tiene valor por defecto).</li>
              <li>Revisa env.example.md para conocer las variables necesarias y copia un .env.local cuando estés listo.</li>
              <li>Si usarás Supabase: sigue docs/auth_roles_instructions.md y configura URL y KEY.</li>
              <li>Personaliza el dashboard: títulos, descripciones y rutas según tu dominio.</li>
              <li>Elimina secciones que no necesites o añade nuevas con la misma estructura.</li>
            </ol>
          </div>

          <div className="rounded-lg border p-4 dark:border-zinc-700">
            <h2 className="font-semibold text-primary-black dark:text-primary-gold mb-2">Documentación relacionada</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm text-primary-black/80 dark:text-primary-gold/80">
              <li><a href="/" className="underline hover:text-primary-red dark:hover:text-primary-white">Página principal</a></li>
              <li><a href="/dashboard" className="underline hover:text-primary-red dark:hover:text-primary-white">Dashboard</a></li>
              <li><a href="/docs/auth_roles_instructions" className="underline hover:text-primary-red dark:hover:text-primary-white">Guía de roles (Supabase)</a></li>
              <li><a href="/README" className="underline hover:text-primary-red dark:hover:text-primary-white">README del proyecto</a></li>
            </ul>
          </div>

          <div className="rounded-lg border p-4 dark:border-zinc-700">
            <h2 className="font-semibold text-primary-black dark:text-primary-gold mb-2">Siguientes pasos sugeridos</h2>
            <ul className="list-disc pl-6 space-y-2 text-sm text-primary-black/80 dark:text-primary-gold/80">
              <li>Configurar autenticación y protección de rutas según tus necesidades.</li>
              <li>Adaptar estilos, paleta de colores y logo.</li>
              <li>Crear módulos/feature folders para tu dominio (ej. ventas, proyectos, CRM).</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}