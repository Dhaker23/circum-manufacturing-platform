# ADR-0006: GitHub Workflow — Branches, Commits, Merge Gates

- **Status:** Accepted
- **Date:** Phase 0
- **Decision owner:** Circum Life Sciences owner (decision 6)
- **Supersedes:** none
- **Superseded by:** none

## Context

The PRD (§16, §31) and Master Prompt (§9, §37) require controlled GitHub delivery: a protected default branch, a development branch, feature branches, truthful sync status, and never committing secrets. The README_HANDOFF (§5) recommends `glm5.2-development` as the development branch and forbids autonomous merges to the protected branch.

The repository baseline is on `main` at commit `94ee637`, in sync with `origin/main`. No development branch exists yet.

## Decision

### Branch model

| Branch | Role | Protection |
|---|---|---|
| `main` | Default / protected / production-baseline | No direct commits; merges only via owner-approved PR |
| `glm5.2-development` | Development integration branch | All phase work merges here; created from `main` at Phase 1 start |
| `phase-XX/<scope>` | Feature branch per phase scope | Branched from `glm5.2-development`; merged back to `glm5.2-development` |

### Merge rules

- **No autonomous merge to `main`.** Owner approval is required before every merge to `main`.
- Merges from `phase-XX/*` → `glm5.2-development` may proceed after the phase validation gate passes.
- Merges from `glm5.2-development` → `main` require an explicit owner decision recorded in the phase validation report.
- Never force-push or rewrite protected history (`main`).

### Commit conventions (Conventional Commits with phase scope)

```
feat(phase-1): add User/Role/Permission schema and RBAC guard
fix(phase-1): correct UserRole composite key order
docs(phase-0): add ADRs and architecture overview
chore(phase-0): untrack db/custom.db and add seed scaffold
test(phase-1): add RBAC policy unit tests
refactor(phase-1): extract state machine into domain layer
```

- One logical change per commit.
- Commit message references the phase and scope.
- Commit body (where useful) lists files changed, tests run, and preview route for UI changes.

### Sync status (truthful only)

- `GITHUB SYNC: PUSHED` — branch + commit hash + push result recorded.
- `GITHUB SYNC: COMMIT CREATED — PUSH BLOCKED` — local commit exists, push failed (auth/network); preserve and report.
- `GITHUB SYNC: UNAVAILABLE` — no remote access.

Never claim a push that did not happen.

### Secret policy (never commit)

- `.env*` files (already in `.gitignore`)
- GitHub tokens / API keys / PLC credentials
- `db/*.db` binary files (per ADR-0007)
- `dev.log`, `server.log` (already in `.gitignore`)
- Real customer/quality/patient data
- DEMO/TEST data must be clearly labeled and contain no real Circum information

## Consequences

- **Positive:** `main` always reflects owner-approved baseline; phase work is isolated; rollback is straightforward (revert a merge commit on `glm5.2-development`); audit trail of decisions.
- **Negative:** Slightly more ceremony than direct-to-main commits; acceptable for a regulated system.
- **Neutral:** GitHub PAT used one-shot in the baseline push was **not** persisted; the owner must revoke it (already flagged) and provide a fresh credential mechanism for Phase 1 pushes.

## Execution timing

- **Phase 1 setup (after final Phase 0 approval):** create `glm5.2-development` from `main`, push it to `origin`, then branch `phase-1/identity-rbac` for the first feature work.

## Alternatives considered

- **Trunk-based (direct to `main`):** Rejected — no owner gate on baseline integrity.
- **Git-flow (develop + release + hotfix):** Rejected as premature; the phase-gated model already provides release control.

## References

- Owner decision 6 (GitHub).
- PRD §16 (GitHub Source-Control/Delivery), §31 (GitHub Development and Evidence Contract).
- Master Prompt §9 (GitHub Delivery Workflow), §37 (GitHub Delivery Evidence Contract).
- README_HANDOFF §5 (GitHub Repository Contract).
- Related: `docs/git/workflow.md`, ADR-0007 (Database File and Seed).
