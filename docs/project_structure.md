# Estructura del proyecto: App template

Este documento describe cómo está organizado el proyecto, qué hace cada carpeta/archivo clave y cómo extenderlo (crear nuevas páginas, actualizar navegación, integrar autenticación y roles).

## Visión general

Tecnologías principales:
- Next.js (App Router)
- TypeScript
- Supabase (Auth, RLS y perfiles)
- CSS utilitario (clases «primary-*» basadas en la paleta de colores del producto)

## Árbol de directorios (resumen)

```
app-template/
├── app/                 # Rutas y páginas (Next.js App Router)
│   ├── api/             # Endpoints API internos
│   ├── auth/            # Flujo de autenticación (login, sign-up)
│   ├── dashboard/       # Área principal de la aplicación
│   ├── globals.css      # Estilos globales (paleta de colores, utilidades)
│   ├── layout.tsx       # Layout raíz
│   └── page.tsx         # Página raíz (puede redirigir)
├── features/            # Módulos por dominio (UI y lógica de presentación)
│   ├── common/          # Componentes compartidos (Navbar, UI, layouts)
│   ├── inventory/       # Funcionalidades de inventario
│   └── users/           # Tipos, hooks y servicios relacionados a usuarios
├── lib/                 # Librerías y utilidades transversales
│   ├── api/             # Cliente HTTP, interceptores
│   ├── constants/       # Constantes globales
│   ├── supabase/        # Cliente/servidor Supabase y middleware
│   └── utils/           # Helpers y validadores
├── store/               # Estado global (por ejemplo, Zustand)
├── docs/                # Documentación y SQL para configuración
├── public/              # Assets estáticos (logo, imágenes)
├── proxy.ts             # Proxy de Next16 (control de sesión y rutas)
├── next.config.ts       # Configuración de Next.js
├── package.json         # Scripts de desarrollo
└── tsconfig.json        # Configuración de TypeScript
```

## app/: páginas y rutas

- app/layout.tsx: Layout global de la app.
- app/globals.css: estilos globales y paleta (primary-red, -yellow, -gold, -black, -white, -ochre) usados en toda la UI.
- app/page.tsx: página raíz. En muchos entornos se utiliza para redirigir a `/auth/login` o `/dashboard`.
- app/protected/page.tsx: página de ejemplo protegida; lee el rol desde `app_metadata` o `user_metadata` y tiene fallback a `seller`.

### Autenticación
- app/auth/login/: formulario de inicio de sesión.
- app/auth/sign-up/page.tsx: formulario de registro.
  - El acceso a `/auth/sign-up` está controlado por la variable de entorno `NEXT_PUBLIC_SIGNUP_ENABLED` (cuando es `false`, se redirige a `/auth/login`).
  - El rol por defecto en el formulario es `seller` y las opciones de rol se cargan dinámicamente.

### Dashboard
- app/dashboard/layout.tsx: Layout para el área de dashboard.
- app/dashboard/page.tsx: listados de tarjetas (Clientes, Inventario, Financiamientos, Pagos pendientes, Ingresos detallados). Cada tarjeta apunta a su subruta.
- Subrutas disponibles:
  - customers/page.tsx
  - inventory/page.tsx
  - loans/page.tsx
  - pending-payments/page.tsx
  - detailed-income/page.tsx

## features/: componentes y lógica de presentación

Organizado por dominios.

- features/common/
  - layouts/Navbar.tsx: barra superior. Se ha refactorizado en subcomponentes para facilitar mantenimiento:
    - features/common/layouts/components/NavbarLogo.tsx
    - features/common/layouts/components/DesktopNav.tsx
    - features/common/layouts/components/MobileDrawer.tsx
  - ui/: componentes genéricos de UI (por ejemplo, tarjetas de dashboard, botones, inputs).
- features/inventory/: componentes, contenedores, hooks y servicios específicos del inventario.
- features/users/: tipos (`Role`, `ROLE_OPTIONS`), hooks y servicios relacionados a usuarios.

Cómo agregar un ítem a la navegación móvil:
1. Edita `features/common/layouts/components/MobileDrawer.tsx`.
2. Añade un nuevo `<Link href="/dashboard/tu-ruta">...</Link>` con el icono y texto.
3. Mantén las clases utilitarias para conservar el estilo.

## lib/: integración, utilidades y Supabase

- lib/supabase/client.ts: cliente Supabase en el cliente (navegador).
- lib/supabase/server.ts: cliente Supabase en el servidor (SSR).
- lib/supabase/middleware.ts: helpers para refrescar sesión mediante cookies.
- lib/api/: cliente HTTP y `interceptors.ts` si necesitas modificar headers, logs, etc.
- lib/utils/ y lib/utils.ts: funciones de ayuda (formatters, validators, helpers).

## proxy.ts: control de sesión y acceso

Archivo que actúa como proxy/middleware. Responsabilidades:
- Refrescar la sesión en cada request (via `updateSession`).
- Controlar el acceso a `/auth/sign-up`:
  - Si `NEXT_PUBLIC_SIGNUP_ENABLED` (o `SIGNUP_ENABLED`) es `false`, redirige a `/auth/login`.
  - Si es `true`, permite el acceso a la página de registro.
- Matcher configurado para ignorar rutas internas de Next y archivos estáticos.

## store/: estado global

- store/auth.store.ts: estado relacionado con autenticación.
- store/ui.store.ts: estado de UI (p. ej., menús, modales).
- store/index.ts: setup inicial.

## docs/: documentación y SQL

- docs/auth_roles.sql: tipo `user_role` con valores `seller` y `admin`, tabla `profiles`, triggers y políticas RLS.
- docs/auth_roles_instructions.md: guía paso a paso para ejecutar el SQL y verificar la configuración.
- docs/project_structure.md: este documento.

## public/: assets

- `public/logo.webp`: logo principal usado en la aplicación y correos.

## Configuración y scripts

### Variables de entorno (`.env.local`)
- `NEXT_PUBLIC_SUPABASE_URL`: URL del proyecto Supabase.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: clave pública (anon) de Supabase.
- `NEXT_PUBLIC_SIGNUP_ENABLED`: controla el acceso a `/auth/sign-up`.

### Scripts (package.json)
- `dev`: `next dev -p 3010`
- Puedes añadir `build`, `start` y otros scripts según tu flujo de despliegue.

## Estilos

- La paleta de colores se define en `app/globals.css` y se utiliza mediante clases utilitarias como `text-primary-yellow`, `bg-primary-black`, etc.
- Mantén consistencia visual usando las clases existentes y la paleta oficial.

## Convenciones y buenas prácticas

- Componentes y páginas en TypeScript.
- Separación por dominio en `features/` para escalar funcionalidades.
- Lógica de autenticación y lectura de roles:
  - El formulario de registro guarda `role` en `user_metadata`.
  - La app lee el rol desde `app_metadata` o `user_metadata` (fallback a `seller`).

## Cómo añadir una nueva página de dashboard

1. Crea la carpeta y archivo: `app/dashboard/mi-seccion/page.tsx`.
2. Añade una tarjeta en `app/dashboard/page.tsx` usando el componente de tarjetas.
3. Agrega la ruta a la navegación móvil en `MobileDrawer.tsx`.
4. (Opcional) Añade permisos/lectura de datos en `lib/supabase/*` y políticas en `docs/auth_roles.sql` si es necesario.

## Problemas comunes y solución

- Error al acceder a `/auth/sign-up`: verifica `NEXT_PUBLIC_SIGNUP_ENABLED` y el comportamiento de `proxy.ts`.
- Sesión no refresca: revisa `lib/supabase/middleware.ts` y cookies.
- Paleta/estilos no aplican: confirma `app/globals.css` y que las clases utilitarias estén presentes.

---

Si necesitas extender la navegación de escritorio, incorporar contadores en tarjetas o ajustar políticas RLS para nuevos módulos, usa esta estructura como guía y mantén la lógica por dominio en `features/`.