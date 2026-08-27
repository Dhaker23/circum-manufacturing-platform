# ADR-0010: Live Preview Approval Gates

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 10)
- **Supersedes:** none
- **Superseded by:** none

## Context

The PRD (§15, §21, §26, §32) and Master Prompt (§5, §27, §36) mandate a browser-visible live preview for every phase (0–14) with **two** approval gates:
- **A. UX Preview Approval** — before broad implementation.
- **B. Implemented Phase Validation Approval** — after implementation and validation.

Owner decision 10 reaffirms this and specifies the full state matrix every preview must demonstrate.

## Decision

### Two approval gates per phase

#### Gate A — UX Preview Approval

**Purpose:** The owner reviews the proposed visual hierarchy, navigation, role experience, and interaction model **before** broad engineering work begins.

**Deliverables (per phase, before Gate A):**
1. UX objective and personas affected.
2. Information architecture / navigation changes.
3. Page/screen inventory.
4. Component inventory (design-system changes).
5. States and workflow transitions represented.
6. Data requirements (deterministic DEMO/TEST data).
7. Responsive / RTL considerations.
8. Accessibility considerations.
9. Preview route (the `/` route hosts a Phase Selector).
10. Known deviations from reference images + reason.

**Record:** `docs/phase-previews/phase-XX.md` with: route, screens, design decisions, component changes, demo data, a11y/RTL notes, owner decision, revision history.

**Status values (exactly one):**
- `UX PREVIEW STATUS: READY FOR OWNER APPROVAL`
- `UX PREVIEW STATUS: CHANGES REQUIRED`
- `UX PREVIEW STATUS: BLOCKED`

If `CHANGES REQUIRED` or `BLOCKED`: revise before implementation. Never start implementation from a non-approved preview.

#### Gate B — Implemented Phase Validation Approval

**Purpose:** The owner reviews the validated, tested phase before the next phase begins.

**Deliverables (per phase, before Gate B):** the full Phase Validation Report (PRD §23) covering build, unit/integration/API/database/authorization/workflow/UI/E2E/regression tests, security/data-integrity/audit/domain/UX/a11y/code/performance/browser reviews, git status, GitHub sync status, known limitations, final status (PASS / CONDITIONAL / FAIL).

**Status marker:** `PHASE GATE STATUS: READY FOR OWNER REVIEW`

### Full preview state matrix (mandatory per phase)

Every phase preview must demonstrate these states with deterministic DEMO/TEST data:

| State | Requirement |
|---|---|
| Desktop | 1440px viewport, primary |
| Tablet | 768px viewport |
| FR | French strings via next-intl |
| EN | English strings |
| AR + RTL | Arabic strings, `dir="rtl"`, logical-property layout |
| Loading | Skeletons / spinners during async |
| Empty | No-data state with guidance |
| Error | Recoverable error state with action |
| Permission denied | 403 state (role without access) |
| Success | Confirmation / completed workflow |
| Workflow states | All relevant states for the phase's controlled records (e.g. Draft → Submitted → Approved for Phase 6 NCR) |

### Preview mechanics

- The `/` route hosts a **Phase Selector** (Phase 0 → 14) so the owner can navigate to any phase's preview surface.
- Each phase preview is a clearly-labeled `PREVIEW/DEMO` surface (banner) when the design is not yet production-approved.
- Preview data is **deterministic** — the same seed produces the same state across revisions (PRD §24).
- No preview-only state may bypass real authorization/workflow rules (PRD §15.2).
- Browser console + network review before `READY FOR OWNER APPROVAL` (read `dev.log`, use agent-browser to verify render + golden path + responsive + sticky footer).

### Self-verification before Gate A

Before declaring `READY FOR OWNER APPROVAL`, the implementer must:
1. Open the preview route in the browser (via agent-browser).
2. Confirm it renders (no blank screen, no hydration error).
3. Exercise the golden path for the phase.
4. Check responsive (desktop + tablet) + Arabic RTL.
5. Check all required states (loading/empty/error/permission-denied/success/workflow).
6. Read `dev.log` for runtime/console errors.
7. Fix and re-verify until clean.

## Consequences

- **Positive:** The owner sees the design live before engineering invests heavily; design regressions are caught early; the preview is engineering evidence, not decoration.
- **Negative:** Each phase has a preview sub-step before implementation — adds a turn but saves rework.
- **Neutral:** Preview routes are part of the app (not a separate Storybook) so they're always in sync with the real design system.

## Alternatives considered

- **Storybook-only preview:** Rejected — diverges from the real app; PRD §15 prefers the running dev server.
- **Single gate (preview + validation combined):** Rejected by owner decision 10 — two gates are mandatory.

## References

- Owner decision 10 (Live Preview) and 11 (Phase boundary).
- PRD §15 (Live UI/UX Preview Requirement), §21 (Per-Phase UI/UX Preview Scope), §26 (Owner Approval Rule), §32 (Two-Level Phase Approval).
- Master Prompt §5 (Live Phase UI/UX Preview), §27 (Phase-by-Phase Preview Scope), §36 (Preview-First Development Contract).
- README_HANDOFF §3 (Live UI/UX Preview Contract), §10 (Owner Decision Model).
- Related: `docs/phase-previews/phase-00.md`.
