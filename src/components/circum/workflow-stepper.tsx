// CIRCUM WorkflowStepper — visual state machine for controlled records.
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type WorkflowStep = {
  key: string;
  label: string;
  status: "complete" | "current" | "pending";
};

export function WorkflowStepper({
  steps,
  className,
}: {
  steps: WorkflowStep[];
  className?: string;
}) {
  return (
    <ol className={cn("flex flex-wrap items-center gap-2", className)}>
      {steps.map((step, idx) => (
        <li key={step.key} className="flex items-center gap-2">
          <span
            className={cn(
              "flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold",
              step.status === "complete" && "border-success bg-success text-success-foreground",
              step.status === "current" && "border-circum-blue bg-circum-blue text-primary-foreground",
              step.status === "pending" && "border-border bg-muted text-muted-foreground"
            )}
          >
            {step.status === "complete" ? <Check className="h-3.5 w-3.5" /> : idx + 1}
          </span>
          <span
            className={cn(
              "text-xs font-medium",
              step.status === "current" ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {step.label}
          </span>
          {idx < steps.length - 1 && (
            <span className="mx-1 h-px w-6 bg-border sm:w-10" />
          )}
        </li>
      ))}
    </ol>
  );
}
