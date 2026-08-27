// CIRCUM Phase 1 UX Preview — locale store (zustand)
// Lightweight client-side language + RTL state for the preview.
// (Phase 1 backend will replace this with next-intl middleware + providers.)

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Locale } from "./messages";
import { LOCALES } from "./messages";

type LocaleState = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dir: () => "ltr" | "rtl";
};

export const useLocale = create<LocaleState>()(
  persist(
    (set, get) => ({
      locale: "en",
      setLocale: (locale) => set({ locale }),
      dir: () => LOCALES.find((l) => l.code === get().locale)?.dir ?? "ltr",
    }),
    {
      name: "circum-locale",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
