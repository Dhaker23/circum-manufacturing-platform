// CIRCUM KpiCard — strong numerical hierarchy, trend context.
import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  unit = "",
  target,
  delta,
  trendDir,
  icon: Icon,
}: {
  label: string;
  value: number | string;
  unit?: string;
  target?: number | string;
  delta?: string;
  trendDir?: "up" | "down" | "flat";
  icon?: React.ComponentType<{ className?: string }>;
}) {
  const trendColor =
    trendDir === "up"
      ? "text-kpi-positive"
      : trendDir === "down"
        ? "text-kpi-negative"
        : "text-muted-foreground";
  const TrendIcon = trendDir === "up" ? ArrowUpRight : trendDir === "down" ? ArrowDownRight : Minus;

  return (
    <div className="rounded-lg border border-border bg-card p-4 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {label}
          </p>
          <p className="mt-2 font-mono text-2xl font-semibold tabular-nums text-foreground">
            {value}
            {unit && <span className="ms-1 text-sm font-normal text-muted-foreground">{unit}</span>}
          </p>
        </div>
        {Icon && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-circum-blue-soft text-circum-blue">
            <Icon className="h-4.5 w-4.5" />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        {target !== undefined && (
          <span className="text-muted-foreground">
            target <span className="font-medium tabular-nums text-foreground">{target}</span>
          </span>
        )}
        {delta && (
          <span className={cn("inline-flex items-center gap-1 font-medium", trendColor)}>
            <TrendIcon className="h-3 w-3" />
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
