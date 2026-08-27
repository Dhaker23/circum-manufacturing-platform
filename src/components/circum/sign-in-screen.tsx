// CIRCUM Phase 1 UX Preview — Sign-in screen.
"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock, User as UserIcon, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useT } from "@/lib/i18n/use-t";
import { useSession, DEMO_USERS, type DemoUser } from "@/lib/demo/data";

export function SignInScreen({ onSignedIn }: { onSignedIn: () => void }) {
  const t = useT();
  const { signIn } = useSession();
  const [username, setUsername] = useState("demo.directeur@circum.demo");
  const [password, setPassword] = useState("demo");
  const [showPw, setShowPw] = useState(false);
  const [remember, setRemember] = useState(true);

  function demoSignIn(user: DemoUser) {
    signIn(user);
    onSignedIn();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-circum-navy-deep via-circum-navy to-circum-navy p-4">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="mb-6 text-center text-primary-foreground">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg bg-circum-blue text-lg font-bold">
            C
          </div>
          <h1 className="text-2xl font-bold tracking-tight">{t.common.appName}</h1>
          <p className="mt-1 text-sm text-primary-foreground/70">{t.common.appTagline}</p>
        </div>

        {/* Card */}
        <div className="rounded-xl border border-border bg-card p-6 shadow-xl">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-foreground">{t.phase1.signIn}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">{t.phase1.signInSubtitle}</p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="username" className="text-xs font-medium text-foreground">
                {t.phase1.username}
              </label>
              <div className="relative">
                <UserIcon className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="ps-9"
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-xs font-medium text-foreground">
                {t.phase1.password}
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="px-9"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label="toggle password visibility"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" checked={remember} onCheckedChange={(v) => setRemember(!!v)} />
                <label htmlFor="remember" className="text-xs text-muted-foreground">
                  {t.phase1.rememberMe}
                </label>
              </div>
              <button type="button" className="text-xs text-circum-blue hover:underline">
                {t.phase1.forgotPassword}
              </button>
            </div>

            <Button
              className="w-full"
              size="lg"
              onClick={() => {
                const u = DEMO_USERS.find((u) => u.email === username) ?? DEMO_USERS[2];
                demoSignIn(u);
              }}
            >
              {t.phase1.signIn}
            </Button>
          </div>

          {/* Quick demo role switcher */}
          <div className="mt-6 border-t border-border pt-4">
            <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t.phase1.signInDemo}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {DEMO_USERS.slice(0, 6).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => demoSignIn(u)}
                  className="rounded-md border border-border bg-background px-2.5 py-1.5 text-start text-xs transition-colors hover:border-circum-blue hover:bg-circum-blue-soft"
                >
                  <span className="block truncate font-medium text-foreground">{u.roleName}</span>
                  <span className="block truncate text-[10px] text-muted-foreground">{u.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-primary-foreground/50">
          {t.phases.previewNote}
        </p>
      </div>
    </div>
  );
}
