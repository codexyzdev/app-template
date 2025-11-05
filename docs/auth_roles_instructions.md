# Guía: Configurar roles y RLS en Supabase

Esta guía complementa `docs/auth_roles.sql` y explica cómo aplicar el SQL en Supabase para tener roles de usuario (`seller`, `admin`), tabla `profiles` y políticas de seguridad (RLS).

## Prerrequisitos

- Tener un proyecto en Supabase.
- Obtener `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` desde Settings > API.

> Nota: En la plantilla puedes trabajar sin configurar Supabase. Cuando estés listo, añade estas variables a `.env.local`.

## Pasos

1. Abre tu panel de Supabase.
2. En el menú lateral, ve a SQL Editor.
3. Crea una nueva consulta y pega el contenido de `docs/auth_roles.sql`.
4. Ejecuta el script.

Esto hará lo siguiente:

- Crear el tipo `user_role` con valores permitidos: `seller`, `admin`.
- Crear la tabla `profiles` con las columnas básicas (`id`, `role`, etc.).
- Configurar políticas RLS para que cada usuario sólo pueda leer/escribir su propio perfil.
- Añadir triggers para mantener perfiles sincronizados con usuarios de `auth.users`.

## Verificación rápida

1. En la sección de Table Editor, abre la tabla `profiles`.
2. Debe existir una fila por cada usuario registrado, con su `id` y `role`.
3. Si aún no tienes usuarios, regístrate desde la app (o crea uno manualmente en `auth.users`).

## Roles por defecto y registro

- La plantilla usa un rol por defecto `seller` en el formulario de registro.
- Puedes ajustar opciones de rol en `features/users/types`.
- En producción, considera restringir quién puede registrarse (con `NEXT_PUBLIC_SIGNUP_ENABLED`/`SIGNUP_ENABLED`).

## Políticas y seguridad

- Mantén activado RLS en las tablas con datos sensibles.
- Revisa las políticas generadas por el script y adapta según tu modelo.
- Para consultas del lado del servidor que requieran acceso adicional, utiliza el `SERVICE_ROLE_KEY` (nunca en el cliente).

## Migración

Si ya tienes usuarios existentes y quieres asignarles roles:

1. Inserta/actualiza registros en `profiles` con sus `id` y el `role` que corresponda.
2. Verifica que las políticas permiten la lectura/escritura del propio perfil.

## Siguientes pasos

- Conecta la app con Supabase añadiendo `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` a `.env.local`.
- Opcional: configura `NEXT_PUBLIC_SIGNUP_ENABLED` (o `SIGNUP_ENABLED`) para habilitar/inhabilitar el registro.
- Expande el esquema con tablas adicionales para clientes, inventario, préstamos, pagos, etc., manteniendo RLS.