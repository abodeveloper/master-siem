import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type SettingsStoreState = {
  settings: any;
  setSettings: (info: SettingsStoreState['settings']) => void;
  clearSettings: () => void; // Yangi funksiya
};

const useSettingsStore = create<SettingsStoreState>()(
  persist(
    (set) => ({
      settings: null, // Boshlang'ich holat
      setSettings: (data) => {
        set({ settings: data });
      },
      clearSettings: () => {
        set({ settings: null }); // settings ni null ga o'zgartirish
      }
    }),
    {
      name: 'settingsStore', // LocalStorage'ga saqlash uchun nom
      storage: createJSONStorage(() => localStorage) // LocalStorage'da saqlash
    }
  )
);

export default useSettingsStore;
