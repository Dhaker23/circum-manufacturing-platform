// CIRCUM Phase 1 UX Preview — main content area with role-aware screens + states.
"use client";

import { useMemo, useState } from "react";
import {
  Users,
  KeyRound,
  ScrollText,
  Building2,
  ShieldAlert,
  Bell,
  ListTodo,
  UserPlus,
  Pencil,
  Power,
  Search,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useT } from "@/lib/i18n/use-t";
import {
  useSession,
  DEMO_USERS,
  DEMO_ROLES,
  DEMO_AUDIT_EVENTS,
  DEMO_PERMISSIONS,
  DEMO_ORG,
  DEMO_KPIS,
  DEMO_ALERTS,
  DEMO_ACTION_QUEUE,
  type DemoUser,
} from "@/lib/demo/data";
import { AppShell } from "./app-shell";
import { KpiCard } from "./kpi-card";
import { StatusChip } from "./status-chip";
import { WorkflowStepper, type WorkflowStep } from "./workflow-stepper";
import { FilterBar, FilterPill } from "./filter-bar";
import { EmptyState } from "./empty-state";
import { ErrorState } from "./error-state";
import { LoadingState, SkeletonRow } from "./loading-state";
import { PermissionDeniedState } from "./permission-denied-state";
import { SuccessBanner } from "./success-banner";
import { prioritySeverity, userStatusSeverity } from "./status";

type Screen =
  | "command-center"
  | "admin-users"
  | "admin-roles"
  | "admin-permissions"
  | "admin-audit"
  | "admin-org";

type DemoState = "ready" | "loading" | "empty" | "error";

function canAccess(screen: Screen, roleId: string): boolean {
  const access: Record<string, string[]> = {
    "admin-users": ["role-super-admin", "role-site-admin"],
    "admin-roles": ["role-super-admin", "role-site-admin"],
    "admin-permissions": ["role-super-admin", "role-site-admin"],
    "admin-audit": ["role-super-admin", "role-site-admin", "role-auditor"],
    "admin-org": ["role-super-admin", "role-site-admin"],
    "command-center": DEMO_ROLES.map((r) => r.id), // all
  };
  return access[screen]?.includes(roleId) ?? false;
}

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

// ─────────────────────────────────────────────────────────────────────────────
// Command Center
// ─────────────────────────────────────────────────────────────────────────────
function CommandCenter() {
  const t = useT();
  const { user } = useSession();
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-foreground">{t.shell.commandCenter}</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {user?.siteName} · {user?.departmentName}
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {DEMO_KPIS.map((k) => (
          <KpiCard
            key={k.slug}
            label={k.label}
            value={k.value}
            target={k.target}
            delta={k.delta}
            trendDir={k.trendDir}
            icon={k.slug.includes("user") ? Users : k.slug.includes("audit") ? ScrollText : KeyRound}
          />
        ))}
      </div>

      {/* Alerts + Action queue */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Bell className="h-4 w-4 text-circum-blue" />
              {t.shell.alerts}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {DEMO_ALERTS.map((a) => (
              <div key={a.id} className="flex items-start gap-3 rounded-md border border-border p-2.5">
                <StatusChip severity={a.severity}>{a.severity}</StatusChip>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{a.title}</p>
                  <p className="truncate text-xs text-muted-foreground">{a.detail}</p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">{a.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <ListTodo className="h-4 w-4 text-circum-blue" />
              {t.shell.actionQueue}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {DEMO_ACTION_QUEUE.map((a) => (
              <div key={a.id} className="flex items-center gap-3 rounded-md border border-border p-2.5">
                <StatusChip severity={prioritySeverity[a.priority]}>{a.priority}</StatusChip>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{a.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {a.owner} · {a.module}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-medium text-foreground">{a.due}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Workflow state demo */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <ShieldCheck className="h-4 w-4 text-circum-blue" />
            {t.phase1.workflowApproved} — Batch Review Release
          </CardTitle>
        </CardHeader>
        <CardContent>
          <WorkflowStepper
            steps={[
              { key: "ready", label: "Ready for Review", status: "complete" },
              { key: "review", label: "QA Review", status: "complete" },
              { key: "approve", label: "Approve", status: "current" },
              { key: "release", label: "Release", status: "pending" },
            ] satisfies WorkflowStep[]}
          />
        </CardContent>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// User Administration
// ─────────────────────────────────────────────────────────────────────────────
function UserAdmin({
  demoState,
  onRetry,
}: {
  demoState: DemoState;
  onRetry: () => void;
}) {
  const t = useT();
  const [filter, setFilter] = useState<"all" | "active" | "disabled" | "pending">("all");
  const [query, setQuery] = useState("");
  const [success, setSuccess] = useState<string | null>(null);

  const users = useMemo(() => {
    let list = DEMO_USERS;
    if (filter !== "all") list = list.filter((u) => u.status === filter);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }
    return list;
  }, [filter, query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-foreground">{t.phase1.users}</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">{t.phase1.adminUser}</p>
        </div>
        <Button
          size="sm"
          onClick={() => setSuccess(t.phase1.createdUser)}
        >
          <UserPlus className="me-2 h-4 w-4" />
          {t.phase1.newUser}
        </Button>
      </div>

      {success && <SuccessBanner message={success} />}

      <FilterBar>
        <div className="relative min-w-[180px] flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t.common.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-8 bg-muted/50 ps-9 text-sm"
          />
        </div>
        <FilterPill active={filter === "all"} onClick={() => setFilter("all")}>
          {t.common.all}
        </FilterPill>
        <FilterPill active={filter === "active"} onClick={() => setFilter("active")}>
          {t.phase1.active}
        </FilterPill>
        <FilterPill active={filter === "pending"} onClick={() => setFilter("pending")}>
          {t.phase1.pending}
        </FilterPill>
        <FilterPill active={filter === "disabled"} onClick={() => setFilter("disabled")}>
          {t.phase1.disabled}
        </FilterPill>
      </FilterBar>

      <Card>
        <CardContent className="p-0">
          {demoState === "loading" && (
            <div>
              <p className="px-4 py-3 text-sm text-muted-foreground">{t.phase1.loadingUsers}</p>
              <SkeletonRow cols={5} />
              <SkeletonRow cols={5} />
              <SkeletonRow cols={5} />
            </div>
          )}

          {demoState === "error" && (
            <ErrorState
              title={t.phase1.errorLoad}
              description="Network timeout (simulated for preview)."
              onRetry={onRetry}
              retryLabel={t.common.retry}
              className="m-4 border-0"
            />
          )}

          {demoState === "empty" && (
            <EmptyState
              title={t.phase1.noPermissions}
              description={t.phase1.noPermissions}
              className="m-4 border-0"
            />
          )}

          {demoState === "ready" && users.length === 0 && (
            <EmptyState title={t.common.empty} description={t.common.search} className="m-4 border-0" />
          )}

          {demoState === "ready" && users.length > 0 && (
            <div className="overflow-x-auto scroll-circum">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.phase1.userName}</TableHead>
                    <TableHead className="hidden md:table-cell">{t.phase1.email}</TableHead>
                    <TableHead className="hidden lg:table-cell">{t.phase1.role}</TableHead>
                    <TableHead>{t.common.status}</TableHead>
                    <TableHead className="hidden sm:table-cell">{t.phase1.lastLogin}</TableHead>
                    <TableHead className="text-end">{t.common.actions}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((u: DemoUser) => (
                    <TableRow key={u.id}>
                      <TableCell>
                        <div className="flex items-center gap-2.5">
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="bg-circum-blue-soft text-[10px] font-semibold text-circum-blue">
                              {initials(u.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-foreground">{u.name}</p>
                            <p className="truncate text-xs text-muted-foreground md:hidden">{u.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                        {u.email}
                      </TableCell>
                      <TableCell className="hidden text-sm lg:table-cell">
                        <span className="truncate">{u.roleName}</span>
                      </TableCell>
                      <TableCell>
                        <StatusChip severity={userStatusSeverity(u.status)}>
                          {t.phase1[u.status === "active" ? "active" : u.status === "pending" ? "pending" : "disabled"]}
                        </StatusChip>
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground sm:table-cell">
                        {formatDate(u.lastLogin)}
                      </TableCell>
                      <TableCell className="text-end">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" className="h-7 w-7" aria-label={t.phase1.edit}>
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7 text-critical" aria-label={t.phase1.deactivate}>
                            <Power className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Role Administration
// ─────────────────────────────────────────────────────────────────────────────
function RoleAdmin({
  demoState,
  onRetry,
}: {
  demoState: DemoState;
  onRetry: () => void;
}) {
  const t = useT();
  const [success, setSuccess] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-semibold text-foreground">{t.phase1.roles}</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">{t.phase1.adminRole}</p>
        </div>
        <Button size="sm" onClick={() => setSuccess(t.phase1.updatedRole)}>
          <UserPlus className="me-2 h-4 w-4" />
          {t.phase1.newRole}
        </Button>
      </div>

      {success && <SuccessBanner message={success} />}

      {demoState === "loading" && <LoadingState label={t.phase1.loadingRoles} />}

      {demoState === "error" && (
        <ErrorState
          title={t.phase1.errorLoad}
          onRetry={onRetry}
          retryLabel={t.common.retry}
        />
      )}

      {demoState === "ready" && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DEMO_ROLES.map((r) => (
            <Card key={r.id} className="transition-shadow hover:shadow-md">
              <CardContent className="p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{r.name}</p>
                    <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{r.description}</p>
                  </div>
                  {r.isSystem && (
                    <StatusChip severity="info" dot={false}>
                      system
                    </StatusChip>
                  )}
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    {r.userCount} {t.phase1.users.toLowerCase()}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {r.permissions.includes("*") ? "all" : r.permissions.length} {t.phase1.permissions.toLowerCase()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Permission Matrix
// ─────────────────────────────────────────────────────────────────────────────
function PermissionMatrix() {
  const t = useT();
  const sampleRoles = DEMO_ROLES.filter((r) =>
    ["role-super-admin", "role-site-admin", "role-plant-mgr", "role-qual-mgr", "role-qual-eng", "role-operator", "role-auditor"].includes(r.id)
  );

  function hasPermission(roleId: string, slug: string, module: string, action: string): "full" | "partial" | "none" {
    const role = DEMO_ROLES.find((r) => r.id === roleId)!;
    if (role.permissions.includes("*")) return "full";
    if (role.permissions.includes(`${module}.*`)) return "full";
    if (role.permissions.includes(slug)) return "partial";
    if (role.permissions.some((p) => p.startsWith(`${module}.`)) && action === "view") return "none";
    return "none";
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-foreground">{t.phase1.permissionMatrix}</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {t.common.role} × {t.common.module} × {t.common.action}
        </p>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto scroll-circum">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="sticky start-0 bg-card">{t.phase1.permissions}</TableHead>
                  {sampleRoles.map((r) => (
                    <TableHead key={r.id} className="text-center text-xs">
                      <div className="mx-auto max-w-[80px]">
                        <span className="block truncate" title={r.name}>{r.name.split(" ")[0]}</span>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {DEMO_PERMISSIONS.map((p) => (
                  <TableRow key={p.slug}>
                    <TableCell className="sticky start-0 bg-card">
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-foreground">{p.label}</span>
                        <span className="text-[10px] text-muted-foreground">
                          {p.module}.{p.action}
                        </span>
                      </div>
                    </TableCell>
                    {sampleRoles.map((r) => {
                      const level = hasPermission(r.id, p.slug, p.module, p.action);
                      return (
                        <TableCell key={r.id} className="text-center">
                          {level === "full" && (
                            <CheckCircle2 className="mx-auto h-4 w-4 text-success" />
                          )}
                          {level === "partial" && (
                            <div className="mx-auto h-3 w-3 rounded-full bg-warning" title="partial" />
                          )}
                          {level === "none" && (
                            <span className="text-xs text-muted-foreground/40">—</span>
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Audit Viewer
// ─────────────────────────────────────────────────────────────────────────────
function AuditViewer({
  demoState,
  onRetry,
}: {
  demoState: DemoState;
  onRetry: () => void;
}) {
  const t = useT();
  const [query, setQuery] = useState("");

  const events = useMemo(() => {
    if (!query) return DEMO_AUDIT_EVENTS;
    const q = query.toLowerCase();
    return DEMO_AUDIT_EVENTS.filter(
      (e) => e.actor.toLowerCase().includes(q) || e.action.toLowerCase().includes(q) || e.entityId.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-foreground">{t.phase1.auditLog}</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          {t.common.user} · {t.common.action} · {t.common.status} · {t.common.createdAt}
        </p>
      </div>

      <FilterBar>
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t.common.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-8 bg-muted/50 ps-9 text-sm"
          />
        </div>
      </FilterBar>

      <Card>
        <CardContent className="p-0">
          {demoState === "loading" && (
            <div>
              <p className="px-4 py-3 text-sm text-muted-foreground">{t.phase1.loadingAudit}</p>
              <SkeletonRow cols={5} />
              <SkeletonRow cols={5} />
              <SkeletonRow cols={5} />
            </div>
          )}

          {demoState === "error" && (
            <ErrorState
              title={t.phase1.errorLoad}
              onRetry={onRetry}
              retryLabel={t.common.retry}
              className="m-4 border-0"
            />
          )}

          {demoState === "empty" && (
            <EmptyState
              title={t.phase1.noAuditEvents}
              className="m-4 border-0"
              icon={ScrollText}
            />
          )}

          {demoState === "ready" && events.length === 0 && (
            <EmptyState title={t.common.empty} className="m-4 border-0" icon={ScrollText} />
          )}

          {demoState === "ready" && events.length > 0 && (
            <div className="overflow-x-auto scroll-circum">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t.phase1.timestamp}</TableHead>
                    <TableHead>{t.phase1.actor}</TableHead>
                    <TableHead>{t.phase1.event}</TableHead>
                    <TableHead className="hidden md:table-cell">{t.phase1.entity}</TableHead>
                    <TableHead className="hidden lg:table-cell">{t.phase1.previous} → {t.phase1.newValue}</TableHead>
                    <TableHead className="hidden xl:table-cell">{t.phase1.reason}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {events.map((e) => (
                    <TableRow key={e.id}>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground tabular-nums">
                        {formatDate(e.timestamp)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="bg-muted text-[9px] font-semibold">
                              {initials(e.actor)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-foreground">{e.actor}</p>
                            <p className="truncate text-[10px] text-muted-foreground">{e.ipAddress}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <code className="rounded bg-circum-blue-soft px-1.5 py-0.5 text-[11px] font-medium text-circum-blue">
                          {e.action}
                        </code>
                      </TableCell>
                      <TableCell className="hidden text-xs md:table-cell">
                        <span className="font-medium text-foreground">{e.entity}</span>
                        <span className="ms-1 text-muted-foreground">{e.entityId}</span>
                      </TableCell>
                      <TableCell className="hidden text-xs lg:table-cell">
                        <span className="text-muted-foreground line-through">{e.previousState ?? "—"}</span>
                        <span className="mx-1 text-muted-foreground">→</span>
                        <StatusChip severity="success" dot={false}>
                          {e.newState}
                        </StatusChip>
                      </TableCell>
                      <TableCell className="hidden text-xs text-muted-foreground xl:table-cell">
                        {e.reason}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Organization (Sites + Departments)
// ─────────────────────────────────────────────────────────────────────────────
function OrgAdmin() {
  const t = useT();
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold text-foreground">{t.phase1.organization}</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">{t.phase1.adminSite} · {t.phase1.adminDepartment}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Building2 className="h-4 w-4 text-circum-blue" />
              {t.phase1.sites}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {DEMO_ORG.sites.map((s) => (
              <div key={s.id} className="flex items-center gap-3 rounded-md border border-border p-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-circum-navy text-xs font-bold text-primary-foreground">
                  {s.code}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{s.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{s.country} · {s.timezone}</p>
                </div>
                <StatusChip severity="success" dot={false}>
                  {t.phase1.active}
                </StatusChip>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Building2 className="h-4 w-4 text-circum-blue" />
              {t.phase1.departments}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {DEMO_ORG.departments.map((d) => (
              <div key={d.id} className="flex items-center gap-3 rounded-md border border-border p-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-circum-blue-soft text-xs font-bold text-circum-blue">
                  {d.code}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{d.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{DEMO_ORG.sites.find((s) => s.id === d.siteId)?.name}</p>
                </div>
                <StatusChip severity="success" dot={false}>
                  {t.phase1.active}
                </StatusChip>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main preview content
// ─────────────────────────────────────────────────────────────────────────────
export function Phase1Preview() {
  const t = useT();
  const { user } = useSession();
  const [screen, setScreen] = useState<Screen>("command-center");
  const [demoState, setDemoState] = useState<DemoState>("ready");

  if (!user) return null;

  const accessible = canAccess(screen, user.roleId);

  function handleSelect(key: string) {
    if (key === "admin-users") setScreen("admin-users");
    else if (key === "admin-roles") setScreen("admin-roles");
    else if (key === "admin-permissions") setScreen("admin-permissions");
    else if (key === "admin-audit") setScreen("admin-audit");
    else if (key === "admin-org") setScreen("admin-org");
    else if (key === "command-center") setScreen("command-center");
    else setScreen("command-center");
    setDemoState("ready");
  }

  return (
    <AppShell active={screen} onSelect={handleSelect}>
      {!accessible && screen !== "command-center" ? (
        <PermissionDeniedState
          title={t.common.permissionDenied}
          description={
            screen === "admin-users"
              ? t.phase1.noAccessUsers
              : screen === "admin-roles"
                ? t.phase1.noAccessRoles
                : screen === "admin-audit"
                  ? t.phase1.noAccessAudit
                  : t.common.permissionDeniedDesc
          }
        />
      ) : screen === "command-center" ? (
        <CommandCenter />
      ) : screen === "admin-users" ? (
        <UserAdmin demoState={demoState} onRetry={() => setDemoState("ready")} />
      ) : screen === "admin-roles" ? (
        <RoleAdmin demoState={demoState} onRetry={() => setDemoState("ready")} />
      ) : screen === "admin-permissions" ? (
        <PermissionMatrix />
      ) : screen === "admin-audit" ? (
        <AuditViewer demoState={demoState} onRetry={() => setDemoState("ready")} />
      ) : (
        <OrgAdmin />
      )}

      {/* Demo-state controls (preview-only, clearly labeled) */}
      <div className="mt-6 rounded-lg border border-dashed border-circum-blue/40 bg-circum-blue-soft/40 p-3">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-circum-blue">
          <AlertTriangle className="h-3.5 w-3.5" />
          PREVIEW STATE CONTROLS — DEMO/TEST only
        </p>
        <div className="flex flex-wrap gap-1.5">
          <FilterPill active={demoState === "ready"} onClick={() => setDemoState("ready")}>
            ready
          </FilterPill>
          <FilterPill active={demoState === "loading"} onClick={() => setDemoState("loading")}>
            loading
          </FilterPill>
          <FilterPill active={demoState === "empty"} onClick={() => setDemoState("empty")}>
            empty
          </FilterPill>
          <FilterPill active={demoState === "error"} onClick={() => setDemoState("error")}>
            error
          </FilterPill>
        </div>
        <p className="mt-2 text-[11px] text-circum-blue/70">
          Toggle to preview each state on the current screen. Sign out to test the signed-out (permission-denied) state.
        </p>
      </div>
    </AppShell>
  );
}
