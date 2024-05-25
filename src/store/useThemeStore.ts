import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type ThemeStoreState = {
  mode: 'light' | 'dark';
  setTheme: (mode: 'light' | 'dark') => void;
};

const useThemeStore = create<ThemeStoreState>()(
  persist(
    (set) => ({
      mode: 'light',
      setTheme: (mode) => {
        set({ mode });
      }
    }),
    {
      name: 'themeStore',
      storage: createJSONStorage(() => localStorage)
    }
  )
);

export default useThemeStore;
