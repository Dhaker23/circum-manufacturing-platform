# docs/validation — Per-Phase Validation Reports

Each phase produces a validation report here as `phase-XX.md` following PRD §23 (Phase Validation Report).

## Required report fields

Phase; Objective; Requirements Covered; Features Completed; Files Changed; Database Changes; API Changes; UI Changes; UX Preview Route; UX Preview Revision; Owner UX Decision; Design-System Changes; Domain Model Changes; ADR Changes; Tests Executed/Results; Bugs Found/Fixed; Regression Results; Security Review; Data Integrity Review; Audit Review; Performance Review; Browser Review; Git Branch; Commit Hashes; GitHub Sync Status; Known Limitations; Remaining Issues; Final Status (PASS / CONDITIONAL / FAIL).

## Closing marker

Every validation report ends with:
```
PHASE GATE STATUS: READY FOR OWNER REVIEW
```

No phase advances to the next until the owner approves.

## Status

- `phase-00.md` — not yet created (Phase 0 is discovery-only; its "validation" is the blueprint report + ADRs).
