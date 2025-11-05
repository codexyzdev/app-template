// Rol permitido por defecto. Puedes extenderlo añadiendo nuevas opciones en ROLE_OPTIONS.
// Mantén los values en inglés y las etiquetas en español.
export type Role = 'seller' | 'admin' | (string & {});

export type User = {
  id: string;
  email: string | null;
  name: string | null;
  role?: Role;
  created_at?: string | null;
  updated_at?: string | null;
};

export const ROLE_OPTIONS = [
  { value: 'seller', label: 'Vendedor' },
  { value: 'admin', label: 'Administrador' },
] as const;

export type RoleOption = typeof ROLE_OPTIONS[number];

export const ROLE_LABELS: Record<string, string> = ROLE_OPTIONS.reduce((acc, { value, label }) => {
  acc[value] = label;
  return acc;
}, {} as Record<string, string>);

export function getRoleLabel(role: string): string {
  return ROLE_LABELS[role] ?? role;
}