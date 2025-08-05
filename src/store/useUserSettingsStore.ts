import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type SettingsStoreState = {
  userSettings: any;
  setUserSettings: (info: SettingsStoreState['userSettings']) => void;
  clearUserSettings: () => void; // Yangi funksiya
};

const useUserSettingsStore = create<SettingsStoreState>()(
  persist(
    (set) => ({
      userSettings: null, // Boshlang'ich holat
      setUserSettings: (data) => {
        set({ userSettings: data });
      },
      clearUserSettings: () => {
        set({ userSettings: null }); // settings ni null ga o'zgartirish
      }
    }),
    {
      name: 'userSettingsStore', // LocalStorage'ga saqlash uchun nom
      storage: createJSONStorage(() => localStorage) // LocalStorage'da saqlash
    }
  )
);

export default useUserSettingsStore;
