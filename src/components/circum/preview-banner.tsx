// CIRCUM PreviewBanner — visible PREVIEW/DEMO marker on non-production surfaces.
import { Eye } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";

export function PreviewBanner() {
  const t = useT();
  return (
    <div className="flex items-center gap-2 bg-circum-blue-soft px-4 py-1.5 text-xs font-medium text-circum-blue">
      <Eye className="h-3.5 w-3.5" />
      <span className="font-semibold">{t.common.preview}</span>
      <span className="opacity-60">·</span>
      <span className="rounded bg-circum-blue px-1.5 py-0.5 font-bold text-primary-foreground">
        {t.common.demo}
      </span>
      <span className="opacity-60">/</span>
      <span className="rounded border border-circum-blue/40 px-1.5 py-0.5 font-bold">
        {t.common.test}
      </span>
      <span className="ms-1 text-circum-blue/70">{t.phases.previewNote}</span>
    </div>
  );
}
