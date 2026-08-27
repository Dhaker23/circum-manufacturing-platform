// CIRCUM — Phase Selector + Phase 1 UX Preview.
// The / route hosts the Phase Selector (per ADR-0010).
// Phase 0 = discovery (no browser preview).
// Phase 1 = Identity & Administration preview (this turn).

"use client";

import { useState } from "react";
import { useSession } from "@/lib/demo/data";
import { useLocale } from "@/lib/i18n/locale-store";
import { LOCALES } from "@/lib/i18n/messages";
import { useThemeStore } from "@/lib/theme/theme-store";
import { useT } from "@/lib/i18n/use-t";
import { SignInScreen } from "@/components/circum/sign-in-screen";
import { Phase1Preview } from "@/components/circum/phase1-preview";
import {
  Building2,
  LayoutDashboard,
  Users,
  Factory,
  ShieldCheck,
  GitBranch,
  Wrench,
  TrendingUp,
  BarChart3,
  FileText,
  Plug,
  Settings,
  Eye,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

type PhaseId = "phase-0" | "phase-1";

const PHASES: {
  id: PhaseId;
  num: number;
  titleKey: "phase0" | "phase1";
  descKey: "phase1Desc";
  icon: React.ComponentType<{ className?: string }>;
  status: "complete" | "preview" | "pending";
}[] = [
  { id: "phase-0", num: 0, titleKey: "phase0", descKey: "phase1Desc", icon: Eye, status: "complete" },
  { id: "phase-1", num: 1, titleKey: "phase1", descKey: "phase1Desc", icon: Users, status: "preview" },
];

function PhaseSelector({ onStart }: { onStart: () => void }) {
  const t = useT();
  const { locale, setLocale } = useLocale();
  const { theme, toggle } = useThemeStore();
  const [selected, setSelected] = useState<PhaseId | null>(null);

  if (selected === "phase-1") {
    return <Phase1Preview />;
  }

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div dir={locale === "ar" ? "rtl" : "ltr"} className="min-h-screen bg-gradient-to-br from-circum-navy-deep via-circum-navy to-circum-navy p-4 text-primary-foreground md:p-8">
        {/* Top bar */}
        <header className="mx-auto mb-8 flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-circum-blue text-lg font-bold">
              C
            </div>
            <div>
              <p className="text-base font-semibold">{t.common.appName}</p>
              <p className="text-xs text-primary-foreground/60">{t.common.appTagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            {LOCALES.map((l) => (
              <button
                key={l.code}
                onClick={() => setLocale(l.code)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  locale === l.code
                    ? "bg-circum-blue text-primary-foreground"
                    : "text-primary-foreground/70 hover:bg-white/10"
                )}
              >
                {l.flag}
              </button>
            ))}
            <button
              onClick={toggle}
              className="ms-1 rounded-md bg-white/10 px-2.5 py-1 text-xs"
              aria-label="theme"
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
          </div>
        </header>

        {/* Title */}
        <div className="mx-auto mb-8 max-w-5xl text-center">
          <p className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-circum-blue/20 px-3 py-1 text-xs font-medium text-circum-blue-soft">
            <Eye className="h-3 w-3" />
            {t.phases.preview} · {t.common.demo}/{t.common.test}
          </p>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{t.phases.selector}</h1>
          <p className="mt-2 text-sm text-primary-foreground/70">{t.phases.previewNote}</p>
        </div>

        {/* Phase cards */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          {PHASES.map((p) => {
            const Icon = p.icon;
            const isComplete = p.status === "complete";
            const isPreview = p.status === "preview";
            return (
              <button
                key={p.id}
                onClick={() => isPreview && (setSelected(p.id), onStart())}
                disabled={!isPreview}
                className={cn(
                  "group relative overflow-hidden rounded-xl border p-5 text-start transition-all",
                  isPreview
                    ? "border-circum-blue/50 bg-white/5 hover:border-circum-blue hover:bg-white/10"
                    : "border-white/10 bg-white/5 opacity-60"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-circum-blue text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                      isComplete && "bg-success/30 text-success-foreground",
                      isPreview && "bg-circum-blue text-primary-foreground",
                      !isComplete && !isPreview && "bg-muted text-muted-foreground"
                    )}
                  >
                    {isComplete ? "done" : isPreview ? t.phases.previewNote.split(",")[0] : "pending"}
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-primary-foreground/60">
                  {t.common.phase} {p.num}
                </p>
                <h3 className="mt-1 text-base font-semibold">{t.phases[p.titleKey]}</h3>
                <p className="mt-1.5 text-xs text-primary-foreground/60">{t.phases[p.descKey]}</p>
                {isPreview && (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-circum-blue-soft">
                    {t.phases.startPreview}
                    <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                  </p>
                )}
                {isComplete && (
                  <p className="mt-4 text-xs font-medium text-success-foreground/80">
                    ✓ {t.phases.previewNote.split(",")[0]} · {t.common.demo}/{t.common.test}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Module map preview */}
        <div className="mx-auto mt-10 max-w-5xl">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-wide text-primary-foreground/50">
            CIRCUM module map
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { icon: LayoutDashboard, label: t.shell.commandCenter },
              { icon: Factory, label: t.shell.production },
              { icon: ShieldCheck, label: t.shell.quality },
              { icon: GitBranch, label: t.shell.traceability },
              { icon: Wrench, label: t.shell.equipment },
              { icon: TrendingUp, label: t.shell.lean },
              { icon: BarChart3, label: t.shell.analytics },
              { icon: FileText, label: t.shell.documents },
              { icon: Plug, label: t.shell.integrations },
              { icon: Settings, label: t.shell.administration },
              { icon: Building2, label: t.common.site },
              { icon: Users, label: t.common.user },
            ].map((m, i) => {
              const Icon = m.icon;
              return (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-primary-foreground/70"
                >
                  <Icon className="h-3 w-3" />
                  {m.label}
                </span>
              );
            })}
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-primary-foreground/40">
          {t.phases.previewNote}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const { signedIn } = useSession();
  const [view, setView] = useState<"selector" | "sign-in" | "preview">(
    signedIn ? "preview" : "selector"
  );

  if (view === "preview" && signedIn) {
    return <Phase1Preview />;
  }
  if (view === "sign-in") {
    return <SignInScreen onSignedIn={() => setView("preview")} />;
  }
  return <PhaseSelector onStart={() => setView("sign-in")} />;
}
