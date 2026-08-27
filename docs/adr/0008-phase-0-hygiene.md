# ADR-0008: Phase 0 Technical Hygiene

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 8)
- **Supersedes:** none
- **Superseded by:** none

## Context

Phase 0 inspection of the scaffold baseline revealed several configuration issues that lower safety and conflict with the validation-minded engineering principle (PRD §19, Master Prompt §25). Owner decision 8 approved resolving these as **foundation/hygiene changes** (not product features) before Phase 1 implementation.

Per owner decision 11, the **documentation** for these hygiene items is created in Phase 0; the **code changes** are applied as the first Phase 1 setup step after final Phase 0 approval.

## Decision

### H1. `next.config.ts` — disable build-error suppression

**Current:**
```ts
typescript: { ignoreBuildErrors: true },
reactStrictMode: false,
```

**Target:**
```ts
typescript: { ignoreBuildErrors: false },
reactStrictMode: true,
```

**Rationale:** `ignoreBuildErrors: true` lets type errors ship to production — violates validation evidence. `reactStrictMode: false` hides side-effect bugs. Both must be strict for a regulated system.

### H2. `tsconfig.json` — enable strict implicit-any

**Current:** `noImplicitAny: false`

**Target:** `noImplicitAny: true`

**Rationale:** Implicit `any` defeats TypeScript's safety guarantees. A medical-device platform must not have untyped boundaries.

### H3. `src/lib/db.ts` — gate query logging

**Current:**
```ts
new PrismaClient({ log: ['query'] })
```

**Target:**
```ts
new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'warn', 'error'] : ['warn', 'error'],
})
```

**Rationale:** `log: ['query']` always-on leaks query data into logs (potential PHI/quality data exposure) and floods production logs. Gate behind `NODE_ENV`.

### H4. Fix Tailwind v4 / OKLCH configuration mismatch

**Current state (mismatched):**
- `src/app/globals.css` defines tokens in **OKLCH** (e.g. `--primary: oklch(0.205 0 0)`).
- `tailwind.config.ts` maps colors as `hsl(var(--primary))` — expecting HSL values.

Under Tailwind v4 (`@tailwindcss/postcss`), the `@theme inline` directive in `globals.css` is the authoritative mapping; the legacy `hsl(var(--x))` mapping in `tailwind.config.ts` is either redundant or mismatched.

**Target:** Go **CSS-first** — let `globals.css` `@theme inline` be the single source of truth. Remove the legacy `colors` mapping from `tailwind.config.ts` (or align it). Verify all `bg-primary`, `text-foreground`, etc. render correctly in light + dark themes.

**Rationale:** A mismatched token system causes silent visual regressions (e.g. colors rendering as `hsl(oklch(...))` which is invalid). The design system must be reliable before building CIRCUM components on top of it.

### H5. Establish documentation skeleton (done in this turn)

Created:
- `docs/` with 11 subfolders (PRD, architecture, adr, validation, testing, operations, api, user-guides, ui-ux, phase-previews, git)
- `CONTEXT.md`, `DOMAIN_GLOSSARY.md`
- `docs/README.md` (index)
- ADRs 0001–0010
- `docs/git/workflow.md`, `docs/phase-previews/phase-00.md`, `docs/architecture/overview.md`, `docs/architecture/phase-0-decisions.md`
- Placeholder `README.md` in remaining subfolders

### H6. Establish ADR process (done in this turn)

- ADRs live in `docs/adr/NNNN-kebab-title.md`.
- Format: Status / Date / Decision owner / Supersedes / Superseded by / Context / Decision / Consequences / Alternatives / References.
- Numbered sequentially from 0001.
- Once `Accepted`, an ADR is immutable; supersession requires a new ADR referencing the old one.
- Every architectural decision with cross-phase impact gets an ADR.

## Execution timing

| Hygiene item | Phase 0 (this turn) | Phase 1 setup (after final approval) |
|---|---|---|
| H1 next.config.ts | documented | apply |
| H2 tsconfig.json | documented | apply |
| H3 db.ts logging | documented | apply |
| H4 Tailwind/OKLCH | documented | apply + verify in browser |
| H5 docs skeleton | ✅ done | — |
| H6 ADR process | ✅ done | — |

## Consequences

- **Positive:** The foundation enforces validation-minded engineering from Phase 1 onward; type errors and side-effect bugs surface immediately; production logs don't leak query data; design tokens render reliably.
- **Negative:** Enabling strict checks may surface pre-existing scaffold issues that need fixing — acceptable and expected.
- **Neutral:** These changes are foundation, not features; they do not advance the phase roadmap.

## References

- Owner decision 8 (Phase 0 hygiene) and 11 (documentation first, then STOP).
- PRD §19 (Validation-Minded Engineering), §10 (Security).
- Master Prompt §3 (Environment Capability Check), §25 (Validation-Minded Engineering).
- Phase 0 report §29 (Risks R1–R5).
