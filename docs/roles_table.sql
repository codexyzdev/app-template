-- Tabla de roles para Financiamientos
-- Uso: Fuente de verdad para /api/auth/roles y validación en /api/admin/set-role.
-- Orden: Ejecuta este script ANTES (o en paralelo) al archivo docs/auth_roles.sql.
--       No interfiere con el ENUM public.user_role; simplemente añade una tabla maestra.

-- 1) Crear tabla public.roles
create table if not exists public.roles (
  slug text primary key,
  label text not null,
  created_at timestamptz default now()
);

-- 2) Sembrar valores por defecto (idempotente)
insert into public.roles (slug, label) values
  ('seller', 'Vendedor'),
  ('admin',  'Administrador')
on conflict (slug) do update set label = excluded.label;

-- 3) (Opcional) Habilitar RLS y permitir lectura pública
--    Si quieres consumir la lista de roles con la clave anónima directamente,
--    habilita RLS y crea una política de SELECT abierta.
alter table public.roles enable row level security;
drop policy if exists roles_select_all on public.roles;
create policy roles_select_all on public.roles
  for select using (true);

-- 4) Notas de mantenimiento
-- - Para añadir un nuevo rol:
--   insert into public.roles (slug, label) values ('nuevo_rol', 'Nuevo rol');
-- - Para actualizar la etiqueta:
--   update public.roles set label = 'Etiqueta actualizada' where slug = 'seller';
-- - Para eliminar un rol (asegúrate de que no esté en uso en perfiles):
--   delete from public.roles where slug = 'seller';

-- 5) Verificación
-- select slug, label from public.roles order by slug;