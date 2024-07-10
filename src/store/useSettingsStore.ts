import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type SettingsStoreState = {
  settings: any;
  setSettings: (info: SettingsStoreState['settings']) => void;
};

const useSettingsStore = create<SettingsStoreState>()(
  persist(
    (set) => ({
      setSettings: (data) => {
        set({ settings: data });
      },
      settings: null
    }),
    {
      name: 'settingsStore',
      storage: createJSONStorage(() => localStorage)
    }
  )
);

export default useSettingsStore;
