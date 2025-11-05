import { create } from 'zustand';

type AuthState = {
  user: { id: string; displayName: string | null } | null;
  setUser: (u: AuthState['user']) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  logout: () => set({ user: null }),
}));