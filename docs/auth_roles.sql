-- Roles y perfiles para Financiamientos
-- Guía paso a paso: orden de ejecución y motivo de cada bloque
-- Ejecuta cada bloque (separado por las líneas ==== BLOQUE X ====
-- en el SQL Editor de Supabase, de arriba hacia abajo).

/*
Orden recomendado y razones:
1) BLOQUE A - Tipo ENUM user_role
   - Define los roles permitidos ('seller', 'admin'). Debe existir antes de usarlo en tablas.
2) BLOQUE B - Tabla public.profiles
   - Crea la tabla de perfiles que referencia auth.users y usa el ENUM de roles.
3) BLOQUE C - Trigger updated_at
   - Mantiene updated_at al día en cada UPDATE de profiles.
4) BLOQUE D - Trigger handle_new_user sobre auth.users
   - Inserta automáticamente un perfil cuando se crea un usuario (copiando metadata: name, phone, role).
5) BLOQUE E - Habilitar RLS
   - Activa Row Level Security en profiles para controlar acceso por usuario/rol.
6) BLOQUE F - Políticas RLS
   - Reglas específicas: el usuario ve/actualiza su perfil; admin puede ver y actualizar todos.
7) BLOQUE G - Función set_user_role
   - Permite que un admin cambie el rol de cualquier usuario.
8) BLOQUE H - Crear primer admin (manual)
   - Asciende un usuario existente a admin para poder operar con privilegios.
9) BLOQUE I - Verificación
   - Consultas para validar que todo quedó correcto.
*/

==================== BLOQUE A: Tipo ENUM user_role ====================
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
    CREATE TYPE public.user_role AS ENUM ('seller', 'admin');
  END IF;
END $$;

==================== BLOQUE B: Tabla public.profiles ====================
CREATE TABLE IF NOT EXISTS public.profiles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  phone TEXT,
  role public.user_role NOT NULL DEFAULT 'seller',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

==================== BLOQUE C: Trigger updated_at ====================
CREATE OR REPLACE FUNCTION public.set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS profiles_set_updated_at ON public.profiles;
CREATE TRIGGER profiles_set_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

==================== BLOQUE D: Trigger handle_new_user ====================
-- Motivo: Al crear un usuario en auth.users, se genera automáticamente su perfil
-- con datos de metadata (display_name/name, phone, role). Si el rol en metadata
-- no es válido, se asigna 'seller' por defecto.
CREATE OR REPLACE FUNCTION public.handle_new_user() RETURNS trigger AS $$
DECLARE
  meta JSONB;
  meta_role TEXT;
BEGIN
  meta := NEW.raw_user_meta_data;
  meta_role := COALESCE(meta->>'role', 'seller');
  INSERT INTO public.profiles (user_id, display_name, phone, role)
  VALUES (
    NEW.id,
    COALESCE(meta->>'display_name', meta->>'name'),
    meta->>'phone',
    CASE WHEN meta_role IN ('seller','admin') THEN meta_role::public.user_role ELSE 'seller'::public.user_role END
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

==================== BLOQUE E: Habilitar RLS ====================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

==================== BLOQUE F: Políticas RLS ====================
-- Motivo: Controlar qué filas puede ver/editar cada usuario.
-- 1) SELECT: usuario ve su propio perfil; admin ve todos.
DROP POLICY IF EXISTS profiles_select ON public.profiles;
CREATE POLICY profiles_select ON public.profiles
  FOR SELECT USING (
    auth.uid() = user_id OR EXISTS (
      SELECT 1 FROM public.profiles p WHERE p.user_id = auth.uid() AND p.role = 'admin'
    )
  );

-- 2) UPDATE: el usuario actualiza su propio perfil.
DROP POLICY IF EXISTS profiles_update_self ON public.profiles;
CREATE POLICY profiles_update_self ON public.profiles
  FOR UPDATE USING (auth.uid() = user_id);

-- 3) UPDATE: admin puede actualizar cualquier perfil (incluye rol).
DROP POLICY IF EXISTS profiles_update_admin ON public.profiles;
CREATE POLICY profiles_update_admin ON public.profiles
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles p WHERE p.user_id = auth.uid() AND p.role = 'admin')
  );

==================== BLOQUE G: Función set_user_role ====================
-- Motivo: Exponer una función segura para que solo admins cambien roles.
CREATE OR REPLACE FUNCTION public.set_user_role(target_user UUID, new_role public.user_role)
RETURNS VOID AS $$
BEGIN
  -- Verificar que quien llama es admin
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles p WHERE p.user_id = auth.uid() AND p.role = 'admin'
  ) THEN
    RAISE EXCEPTION 'Solo administradores pueden cambiar roles';
  END IF;

  UPDATE public.profiles SET role = new_role WHERE user_id = target_user;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

==================== BLOQUE H: Crear primer admin (MANUAL) ====================
-- Motivo: Necesitas al menos un admin para gestionar roles de otros usuarios.
-- Ejecuta UNA de las dos opciones, según lo que tengas disponible.
-- Opción A: por email
-- UPDATE public.profiles SET role = 'admin' WHERE user_id = (
--   SELECT id FROM auth.users WHERE email = 'admin@tu-dominio.com'
-- );

-- Opción B: por UUID de usuario
-- UPDATE public.profiles SET role = 'admin' WHERE user_id = '00000000-0000-0000-0000-000000000000';

==================== BLOQUE I: Verificación ====================
-- Revisa que existan perfiles y roles correctos
-- SELECT user_id, display_name, role FROM public.profiles ORDER BY created_at DESC;