// CIRCUM LoadingState — skeleton block.
import { cn } from "@/lib/utils";

export function LoadingState({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center justify-center gap-3 rounded-lg border border-border bg-card px-6 py-12", className)}>
      <div className="h-4 w-4 animate-spin rounded-full border-2 border-circum-blue border-t-transparent" />
      {label && <span className="text-sm text-muted-foreground">{label}</span>}
    </div>
  );
}

export function SkeletonRow({ cols = 4 }: { cols?: number }) {
  return (
    <div className="flex items-center gap-4 px-4 py-3">
      {Array.from({ length: cols }).map((_, i) => (
        <div key={i} className="h-4 flex-1 animate-pulse rounded bg-muted" />
      ))}
    </div>
  );
}
