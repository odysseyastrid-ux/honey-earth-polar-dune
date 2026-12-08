import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type StudyState = {
  known: Record<string, boolean>;
  mark: (id: string, ok: boolean) => void;
  reset: () => void;
};

const memoryStorage = {
  getItem: () => null,
  setItem: () => undefined,
  removeItem: () => undefined,
};

export const useStudy = create<StudyState>()(
  persist(
    (set) => ({
      known: {},
      mark: (id, ok) =>
        set((state) => ({ known: { ...state.known, [id]: ok } })),
      reset: () => set({ known: {} }),
    }),
    {
      name: "livre-ferme-v1",
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? memoryStorage : window.localStorage,
      ),
      skipHydration: true,
      partialize: (state) => ({ known: state.known }),
    },
  ),
);
