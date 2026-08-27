// CIRCUM StatusChip — restrained semantic status indicator.
import { cn } from "@/lib/utils";
import { severityClass, severityDot, type Severity } from "./status";

export function StatusChip({
  severity = "neutral",
  children,
  className,
  dot = true,
}: {
  severity?: Severity;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        severityClass[severity],
        className
      )}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", severityDot[severity])} />}
      {children}
    </span>
  );
}
