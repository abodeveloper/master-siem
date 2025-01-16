import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type FilterStore = {
  filters: Record<string, any>;
  getFilters: (key: string) => any;
  setPageFilters: (key: string, values: any) => void;
  clearFilters: (key: string) => void;
  clearAllFilters: () => void; // Yangi funksiya
};

const useFilterStore = create<FilterStore>()(
  persist(
    (set, get) => ({
      filters: {}, // Default qiymat sifatida bo'sh obyekt
      getFilters: (key) => {
        const filters = get().filters; // `get` yordamida holatni olish
        return filters[key] || null; // Mavjud bo'lmasa `null` qaytariladi
      },
      setPageFilters: (key, values) =>
        set((state) => ({
          filters: { ...state.filters, [key]: values }
        })),
      clearFilters: (key) =>
        set((state) => {
          const updatedFilters = { ...state.filters };
          delete updatedFilters[key];
          return { filters: updatedFilters };
        }),
      clearAllFilters: () => set({ filters: {} }) // Barcha filtrlarni tozalash
    }),
    {
      name: 'filterStore', // LocalStorage'ga saqlash uchun nom
      storage: createJSONStorage(() => localStorage) // LocalStorage'da saqlash
    }
  )
);

export default useFilterStore;
