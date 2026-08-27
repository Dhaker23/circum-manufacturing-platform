// CIRCUM Phase 1 UX Preview — theme store (zustand, persisted)
// Wraps next-themes usage for the preview shell.

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

type Theme = "light" | "dark";

type ThemeState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggle: () => void;
};

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: "light",
      setTheme: (theme) => set({ theme }),
      toggle: () => set({ theme: get().theme === "light" ? "dark" : "light" }),
    }),
    {
      name: "circum-theme",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
