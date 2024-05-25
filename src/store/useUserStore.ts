import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

type UserStoreState = {
  me: any;
  setMe: (info: UserStoreState['me']) => void;
};

const useUserStore = create<UserStoreState>()(
  persist(
    (set) => ({
      setMe: (data) => {
        set({ me: data });
      },
      me: null
    }),
    {
      name: 'userStore',
      storage: createJSONStorage(() => localStorage)
    }
  )
);

export default useUserStore;
