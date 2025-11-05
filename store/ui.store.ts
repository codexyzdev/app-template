import { create } from 'zustand';

type UIState = {
  theme: 'light' | 'dark';
  setTheme: (t: UIState['theme']) => void;
};

export const useUIStore = create<UIState>((set) => ({
  theme: 'light',
  setTheme: (t) => set({ theme: t }),
}));