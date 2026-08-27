# docs/testing — Testing Strategy

## Strategy (per Master Prompt §19, §28)

| Level | Framework (proposed) | Scope |
|---|---|---|
| Unit | Vitest | Domain logic, state machines, KPI evaluators, RBAC policy |
| Integration | Vitest | Service-layer + Prisma (test DB) |
| API | Vitest + supertest-style | REST routes, Zod in/out, auth, RBAC |
| Database | Vitest + Prisma test DB | Constraints, transactions, migrations |
| Authorization | Vitest | Role × Action × Scope matrix |
| Workflow | Vitest | State-machine transitions (allowed + rejected) |
| UI | Vitest + Testing Library | Component rendering, states |
| E2E | Playwright | Role journeys, browser review |
| Regression | Vitest + Playwright | Growing suite per phase |
| Browser/console review | Agent-browser | Render, golden path, responsive, RTL, dev.log errors |

## TDD (where appropriate)

`RED → GREEN → REFACTOR → REGRESSION`. Never delete or weaken tests to make a build pass (Master Prompt §19).

## Status

- No test framework installed yet (Vitest + Playwright to be installed at Phase 1 setup).
- `tests/` currently contains 3 runtime-build shell scripts (scaffold artifacts, not CIRCUM tests).
