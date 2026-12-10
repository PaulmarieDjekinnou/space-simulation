# Architecture decisions (ADR)

One ADR = one decision, about 30 lines. Numbering is continuous. An ADR is never
rewritten: when a decision changes, a new ADR replaces it and the old one becomes
`SUPERSEDED by ADR-xxx`.

**Does it need an ADR?** "If I'm wrong, can I undo it in less than a day?"
Yes: no ADR, mention it in the PR. No, or it shapes other choices: write an ADR,
in the same PR as the change.

## Log

| ADR | Decision | Status |
|---|---|---|
| [ADR-001](ADR-001-record-architecture-decisions.md) | Record significant decisions as ADRs in `docs/adr/` | ACCEPTED |
| [ADR-002](ADR-002-frontend-stack.md) | Frontend: Angular for the application, Three.js for the 3D scene | ACCEPTED |
| [ADR-003](ADR-003-single-repository.md) | One repository with `frontend/`, `backend/`, `infra/` folders | ACCEPTED |

## Template

```markdown
# ADR-0xx — [Decision in one sentence]
Date: YYYY-MM-DD · Status: PROPOSED / ACCEPTED / SUPERSEDED by ADR-0xx

## Context
What problem? What constraints? What do I know and not know?

## Options considered
| Option | Pros | Cons |
|---|---|---|
| A | … | … |
| B (chosen) | … | … |

## Decision
[B in one precise sentence]

## Consequences
- Positive: …
- Accepted negatives: …
- To watch: …
```
