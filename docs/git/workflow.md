# CIRCUM — GitHub Workflow

> Operational branch/commit/merge rules. Ratified by [ADR-0006](../adr/0006-github-workflow.md).

## Repository

- **Remote (origin):** `https://github.com/Dhaker23/circum-manufacturing-platform.git`
- **Default / protected branch:** `main`
- **Development branch:** `glm5.2-development` (to be created from `main` at Phase 1 start)
- **Feature branch pattern:** `phase-XX/<scope>` (e.g. `phase-1/identity-rbac`)

## Branch model

```
main  ◀──── owner-approved merge only (never autonomous)
 │
 └─ glm5.2-development  ◀──── phase work integrates here
      │
      ├─ phase-1/identity-rbac
      ├─ phase-1/auth-nextauth
      ├─ phase-1/audit-trail
      └─ ...
```

## Merge rules

| From → To | Rule |
|---|---|
| `phase-XX/*` → `glm5.2-development` | Allowed after phase validation gate passes |
| `glm5.2-development` → `main` | **Owner approval required** — recorded in the phase validation report |
| Any → `main` direct | **Forbidden** |
| Force-push to `main` | **Forbidden** without explicit owner approval |

## Commit conventions (Conventional Commits + phase scope)

```
<type>(phase-<N>): <short imperative summary>

<optional body: files changed, tests run, preview route for UI changes>

<optional footer: breaking change notes, ADR references>
```

### Types

- `feat` — new feature
- `fix` — bug fix
- `docs` — documentation only
- `chore` — build/tooling/config (no production code)
- `test` — tests only
- `refactor` — code restructuring without behavior change
- `perf` — performance improvement
- `ci` — CI config

### Examples

```
feat(phase-1): add User/Role/Permission Prisma schema
fix(phase-1): correct UserRole composite key ordering
docs(phase-0): add ADRs 0001-0010 and architecture overview
chore(phase-0): untrack db/custom.db and update gitignore
test(phase-1): add RBAC policy authorization tests
```

## Per change-set workflow

1. Check git state (`git status`, `git branch`).
2. Make the smallest controlled change.
3. Run relevant checks (`bun run lint`, tests for the phase).
4. Commit with phase-scoped conventional message.
5. Push to `glm5.2-development` when GitHub access is available.
6. Record branch + commit hash + push status in the phase log.
7. For UI changes, refresh/review the live preview.

## Sync status (truthful only)

Use exactly one per change set:

| Status | Meaning |
|---|---|
| `GITHUB SYNC: PUSHED` | Branch + commit hash + push result recorded |
| `GITHUB SYNC: COMMIT CREATED — PUSH BLOCKED` | Local commit exists, push failed; preserve and report |
| `GITHUB SYNC: UNAVAILABLE` | No remote access |

Never claim a push that did not happen.

## Secret policy (never commit)

Forbidden in any commit:
- `.env*` files
- GitHub tokens / API keys / PLC credentials
- `db/*.db` binary files (per ADR-0007)
- `dev.log`, `server.log`
- Real customer / quality / patient data
- Real Circum operational data

If a secret is accidentally committed:
1. Stop.
2. Rotate the secret immediately (do not just delete the file — git history retains it).
3. Report the incident to the owner.
4. Rewrite history **only** with explicit owner approval (force-push to `main` requires owner approval per ADR-0006).

## Phase evidence record

Per accepted change set, record in the phase validation report:
- repository
- branch
- commit hash
- commit message
- files changed
- tests run
- preview route (if UI changed)
- push status
- pull request reference (if one exists)
