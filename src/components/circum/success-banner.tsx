// CIRCUM SuccessBanner — confirmation / completed workflow.
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function SuccessBanner({
  message,
  className,
}: {
  message: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-md border border-success/40 bg-success/10 px-3.5 py-2.5 text-sm",
        className
      )}
      role="status"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
      <span className="text-success-foreground/90">{message}</span>
    </div>
  );
}
