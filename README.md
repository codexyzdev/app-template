# App Template (Next.js + Supabase + Tailwind v4)

Plantilla base para crear aplicaciones web modernas con Next.js (App Router), Supabase (auth y RLS) y TailwindCSS v4.

## Características

- Autenticación con Supabase (login y registro opcional por bandera)
- Control de sesión vía middleware (refresco de cookies)
- Estructura modular por dominios en `features/`
- Dashboard con secciones de ejemplo (Clientes, Inventario, Prestamos, Pagos pendientes, Ingresos detallados)
- Configuración de branding vía variable de entorno `NEXT_PUBLIC_APP_NAME`
- Tailwind v4 listo con paleta de colores base en `app/globals.css`

## Requisitos

- Node.js 18+
- pnpm o npm
- Cuenta de Supabase

## Empezar

1. Clona este repositorio o usa “Use this template”
2. Instala dependencias:
   - pnpm install
3. Copia el archivo de entorno:
   - copia `.env.example` a `.env.local` y completa los valores
4. Ejecuta el entorno de desarrollo:
   - pnpm dev (por defecto en http://localhost:3010)

## Variables de entorno

Archivo `.env.local`:

```
NEXT_PUBLIC_APP_NAME=Mi App
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_SIGNUP_ENABLED=true
# (opcional alternativa) SIGNUP_ENABLED=true
```

Notas:
- No expongas claves de servicio (SERVICE_ROLE) en el cliente.
- `NEXT_PUBLIC_SIGNUP_ENABLED` controla el acceso a `/auth/sign-up`.

## Supabase (roles y RLS)

Revisa `docs/auth_roles.sql` para crear el tipo `user_role`, la tabla `profiles` y las políticas RLS.
Sigue los pasos detallados en `docs/auth_roles_instructions.md` para aplicar el SQL y verificar que todo funcione.

## Estructura del proyecto

Consulta `docs/project_structure.md` para una explicación completa de carpetas, flujos y convenciones.

## Personalización del branding

- Cambia `NEXT_PUBLIC_APP_NAME` para actualizar el nombre visible en el Navbar y metadatos.
- Ajusta la paleta de colores en `app/globals.css` (variables `--color-primary-*`).

## Despliegue

- Configura las variables de entorno en tu plataforma (Vercel, Netlify, etc.).
- Verifica que el middleware funcione correctamente en producción (sesión y acceso a `/auth/sign-up`).

## Licencia

Uso interno como plantilla. Añade o ajusta la licencia según tu caso.