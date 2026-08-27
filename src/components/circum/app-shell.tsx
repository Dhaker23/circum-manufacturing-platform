// CIRCUM AppShell — navy sidebar + header + role-aware navigation.
// Per PRD §14 / §28 / §30 and Master Prompt §6 / §33.

"use client";

import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Factory,
  ShieldCheck,
  GitBranch,
  Wrench,
  TrendingUp,
  BarChart3,
  FileText,
  Plug,
  Settings,
  Users,
  KeyRound,
  ScrollText,
  Building2,
  Search,
  Bell,
  Globe,
  Sun,
  Moon,
  LogOut,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useT } from "@/lib/i18n/use-t";
import { useLocale } from "@/lib/i18n/locale-store";
import { LOCALES, type Locale } from "@/lib/i18n/messages";
import { useThemeStore } from "@/lib/theme/theme-store";
import { useSession, DEMO_ORG, type DemoUser } from "@/lib/demo/data";
import { PreviewBanner } from "./preview-banner";

type NavItem = {
  key: string;
  labelKey: keyof ReturnType<typeof useT>["shell"];
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

function navForRole(roleId: string): NavGroup[] {
  // Role-aware navigation per PRD §27.2 — least privilege.
  const all: NavGroup[] = [
    {
      label: "shell.commandCenter",
      items: [{ key: "command-center", labelKey: "commandCenter", icon: LayoutDashboard }],
    },
    {
      label: "shell.production",
      items: [{ key: "production", labelKey: "production", icon: Factory }],
    },
    {
      label: "shell.quality",
      items: [{ key: "quality", labelKey: "quality", icon: ShieldCheck }],
    },
    {
      label: "shell.traceability",
      items: [{ key: "traceability", labelKey: "traceability", icon: GitBranch }],
    },
    {
      label: "shell.equipment",
      items: [{ key: "equipment", labelKey: "equipment", icon: Wrench }],
    },
    {
      label: "shell.lean",
      items: [{ key: "lean", labelKey: "lean", icon: TrendingUp }],
    },
    {
      label: "shell.analytics",
      items: [{ key: "analytics", labelKey: "analytics", icon: BarChart3 }],
    },
    {
      label: "shell.documents",
      items: [{ key: "documents", labelKey: "documents", icon: FileText }],
    },
    {
      label: "shell.integrations",
      items: [{ key: "integrations", labelKey: "integrations", icon: Plug }],
    },
    {
      label: "shell.administration",
      items: [
        { key: "admin-users", labelKey: "administration", icon: Users },
        { key: "admin-roles", labelKey: "administration", icon: KeyRound },
        { key: "admin-permissions", labelKey: "administration", icon: ShieldCheck },
        { key: "admin-audit", labelKey: "administration", icon: ScrollText },
        { key: "admin-org", labelKey: "administration", icon: Building2 },
      ],
    },
  ];

  // Map roles → allowed nav groups (simplified for preview)
  const roleAccess: Record<string, string[]> = {
    "role-super-admin": all.map((g) => g.label),
    "role-site-admin": ["shell.commandCenter", "shell.administration"],
    "role-plant-mgr": ["shell.commandCenter", "shell.production", "shell.quality", "shell.lean", "shell.analytics"],
    "role-prod-mgr": ["shell.commandCenter", "shell.production", "shell.analytics"],
    "role-planner": ["shell.commandCenter", "shell.production"],
    "role-supervisor": ["shell.commandCenter", "shell.production"],
    "role-operator": ["shell.commandCenter"],
    "role-qual-mgr": ["shell.commandCenter", "shell.quality", "shell.documents"],
    "role-qa-reviewer": ["shell.commandCenter", "shell.quality"],
    "role-qual-eng": ["shell.commandCenter", "shell.quality"],
    "role-lab-tech": ["shell.commandCenter", "shell.quality"],
    "role-val-eng": ["shell.commandCenter", "shell.equipment", "shell.documents"],
    "role-maint-mgr": ["shell.commandCenter", "shell.equipment"],
    "role-maint-tech": ["shell.commandCenter", "shell.equipment"],
    "role-calib-tech": ["shell.commandCenter", "shell.equipment"],
    "role-wh-mgr": ["shell.commandCenter", "shell.traceability"],
    "role-lean-mgr": ["shell.commandCenter", "shell.lean", "shell.analytics"],
    "role-auditor": ["shell.commandCenter", "shell.traceability", "shell.administration"],
    "role-exec-viewer": ["shell.commandCenter", "shell.analytics"],
  };

  const allowed = roleAccess[roleId] ?? ["shell.commandCenter"];
  return all.filter((g) => allowed.includes(g.label));
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function navLabel(key: string, t: ReturnType<typeof useT>): string {
  const map: Record<string, string> = {
    "command-center": t.shell.commandCenter,
    production: t.shell.production,
    quality: t.shell.quality,
    traceability: t.shell.traceability,
    equipment: t.shell.equipment,
    lean: t.shell.lean,
    analytics: t.shell.analytics,
    documents: t.shell.documents,
    integrations: t.shell.integrations,
    "admin-users": t.phase1.users,
    "admin-roles": t.phase1.roles,
    "admin-permissions": t.phase1.permissionMatrix,
    "admin-audit": t.phase1.audit,
    "admin-org": t.phase1.organization,
  };
  return map[key] ?? t.shell.administration;
}

function ShellContent({
  active,
  onSelect,
  user,
  t,
}: {
  active: string;
  onSelect: (key: string) => void;
  user: DemoUser;
  t: ReturnType<typeof useT>;
}) {
  const groups = useMemo(() => navForRole(user.roleId), [user.roleId]);
  return (
    <nav className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-circum-blue text-primary-foreground font-bold text-sm">
          C
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-sidebar-foreground">{t.common.appName}</p>
          <p className="truncate text-[10px] text-sidebar-foreground/60">{t.common.appTagline}</p>
        </div>
      </div>

      <div className="mx-3 mb-2 rounded-md bg-sidebar-accent/60 px-3 py-2">
        <p className="truncate text-xs font-medium text-sidebar-accent-foreground">{user.siteName}</p>
        <p className="truncate text-[10px] text-sidebar-foreground/60">{user.departmentName}</p>
      </div>

      <div className="scroll-circum flex-1 overflow-y-auto px-2 pb-4">
        {groups.map((group) => (
          <div key={group.label} className="mb-2">
            <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wide text-sidebar-foreground/40">
              {t.shell[group.items[0].labelKey]}
            </p>
            {group.items.map((Item) => {
              const Icon = Item.icon;
              const isActive = active === Item.key;
              return (
                <button
                  key={Item.key}
                  type="button"
                  onClick={() => onSelect(Item.key)}
                  className={cn(
                    "group mb-0.5 flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{navLabel(Item.key, t)}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="border-t border-sidebar-border px-3 py-3">
        <div className="flex items-center gap-2.5">
          <Avatar className="h-8 w-8 border border-sidebar-border">
            <AvatarFallback className="bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground">
              {initials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-sidebar-foreground">{user.name}</p>
            <p className="truncate text-[10px] text-sidebar-foreground/60">{user.roleName}</p>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function AppShell({
  active,
  onSelect,
  children,
}: {
  active: string;
  onSelect: (key: string) => void;
  children: React.ReactNode;
}) {
  const t = useT();
  const { locale, setLocale } = useLocale();
  const { theme, toggle } = useThemeStore();
  const { user, signOut } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [site, setSite] = useState(user?.siteId ?? "site-tn");

  if (!user) return null;

  const sites = DEMO_ORG.sites;
  const departments = DEMO_ORG.departments.filter((d) => d.siteId === site);

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <div dir={locale === "ar" ? "rtl" : "ltr"} className="flex min-h-screen bg-background text-foreground">
        {/* Desktop sidebar */}
        <aside className="hidden w-60 shrink-0 bg-sidebar md:block">
          <ShellContent active={active} onSelect={onSelect} user={user} t={t} />
        </aside>

        {/* Mobile sidebar */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetContent side="start" className="w-72 bg-sidebar p-0">
            <SheetTitle className="sr-only">{t.common.appName}</SheetTitle>
            <ShellContent
              active={active}
              onSelect={(k) => {
                onSelect(k);
                setMobileOpen(false);
              }}
              user={user}
              t={t}
            />
          </SheetContent>
        </Sheet>

        {/* Main */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header */}
          <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-card px-3 md:px-4">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </Button>

            <div className="relative hidden flex-1 max-w-md sm:block">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t.common.search}
                className="h-9 bg-muted/50 ps-9 text-sm"
              />
            </div>

            <div className="ms-auto flex items-center gap-1">
              {/* Site selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden gap-1.5 lg:flex">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <span className="max-w-[120px] truncate">
                      {sites.find((s) => s.id === site)?.code ?? t.common.site}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{t.shell.selectSite}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {sites.map((s) => (
                    <DropdownMenuItem key={s.id} onClick={() => setSite(s.id)}>
                      <Building2 className="me-2 h-3.5 w-3.5" />
                      <span className="flex-1 truncate">{s.name}</span>
                      <span className="text-xs text-muted-foreground">{s.code}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Department selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="hidden gap-1.5 lg:flex">
                    <span className="max-w-[100px] truncate text-muted-foreground">
                      {departments[0]?.name ?? t.common.department}
                    </span>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{t.shell.selectDepartment}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {departments.map((d) => (
                    <DropdownMenuItem key={d.id}>
                      <span className="flex-1 truncate">{d.name}</span>
                      <span className="text-xs text-muted-foreground">{d.code}</span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Language */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label={t.shell.language}>
                    <Globe className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{t.shell.language}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {LOCALES.map((l) => (
                    <DropdownMenuItem
                      key={l.code}
                      onClick={() => setLocale(l.code as Locale)}
                      className={locale === l.code ? "bg-accent" : ""}
                    >
                      <span className="me-2 text-xs font-bold text-muted-foreground">{l.flag}</span>
                      <span className="flex-1">{l.label}</span>
                      {locale === l.code && <span className="h-1.5 w-1.5 rounded-full bg-circum-blue" />}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Theme */}
              <Button variant="ghost" size="icon" onClick={toggle} aria-label={t.shell.themeToggle}>
                {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              {/* Notifications */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative" aria-label={t.shell.notifications}>
                    <Bell className="h-4 w-4" />
                    <span className="absolute end-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-critical" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-72">
                  <DropdownMenuLabel>{t.shell.alerts}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex-col items-start gap-0.5">
                    <span className="text-xs font-medium text-critical">Calibration expired</span>
                    <span className="text-xs text-muted-foreground">INS-023 · Line 3</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex-col items-start gap-0.5">
                    <span className="text-xs font-medium text-warning-foreground">Pending user approval</span>
                    <span className="text-xs text-muted-foreground">Demo Pending User</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* User menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-circum-blue-soft text-xs font-semibold text-circum-blue">
                        {initials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>
                    <div className="flex flex-col gap-0.5">
                      <span className="truncate text-sm font-medium">{user.name}</span>
                      <span className="truncate text-xs font-normal text-muted-foreground">{user.email}</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Users className="me-2 h-3.5 w-3.5" />
                    {t.shell.profile}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => signOut()}>
                    <LogOut className="me-2 h-3.5 w-3.5" />
                    {t.shell.signOut}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          <PreviewBanner />

          <main className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
