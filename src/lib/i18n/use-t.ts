// CIRCUM Phase 1 UX Preview — translation hook
import { useLocale } from "./locale-store";
import { MESSAGES, type Messages } from "./messages";

export function useT(): Messages {
  const locale = useLocale((s) => s.locale);
  return MESSAGES[locale];
}

export function useDir(): "ltr" | "rtl" {
  return useLocale((s) => s.dir());
}
