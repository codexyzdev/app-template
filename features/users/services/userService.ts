import { User } from "../types/user.types";

export const userService = {
  async list(): Promise<User[]> {
    const res = await fetch('/api/users', { headers: { 'accept': 'application/json' } });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Error al obtener usuarios (${res.status}): ${text}`);
    }
    const json = await res.json();
    return (json.users || []) as User[];
  },
};