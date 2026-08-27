// CIRCUM design system — status utilities shared by all CIRCUM components.

export type Severity = "success" | "warning" | "critical" | "info" | "neutral";
export type Priority = "high" | "medium" | "low";

export const severityClass: Record<Severity, string> = {
  success: "bg-success/12 text-success border-success/30",
  warning: "bg-warning/15 text-warning-foreground border-warning/40",
  critical: "bg-critical/12 text-critical border-critical/30",
  info: "bg-info/12 text-info border-info/30",
  neutral: "bg-muted text-muted-foreground border-border",
};

export const severityDot: Record<Severity, string> = {
  success: "bg-success",
  warning: "bg-warning",
  critical: "bg-critical",
  info: "bg-info",
  neutral: "bg-neutral-status",
};

export const prioritySeverity: Record<Priority, Severity> = {
  high: "critical",
  medium: "warning",
  low: "info",
};

export function userStatusSeverity(status: "active" | "disabled" | "pending"): Severity {
  if (status === "active") return "success";
  if (status === "pending") return "warning";
  return "neutral";
}
