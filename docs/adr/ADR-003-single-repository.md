# ADR-003 — One repository with `frontend/`, `backend/`, `infra/` folders
Date: 2026-12-10 · Status: ACCEPTED

## Context
The project will have a frontend (ADR-002), later a backend (Java or Rust, not decided),
and infrastructure (Docker, Kafka, PostgreSQL). The code could live in one repository
or in one repository per part. I work alone, with a single release rhythm.

## Options considered
| Option | Pros | Cons |
|---|---|---|
| A (chosen). One repository, one folder per part | a change to the frontend/backend contract is one commit and one PR; ADRs and history in one place; one clone, one set of issues | CI must filter jobs by changed folder |
| B. One repository per part (frontend, backend, infrastructure) | independent permissions, versions and pipelines | built for separate teams; cross-cutting changes need several coordinated PRs; ADRs must live somewhere shared |

## Decision
Everything lives in the `space-simulation` repository: `frontend/`, `backend/`, `infra/`
and `docs/adr/`, each folder created when its phase starts.

## Consequences
- Positive: one place to read the whole project and its decisions; changes that cross
  parts stay atomic.
- Accepted negatives: CI workflows need path filters so a frontend change does not run
  backend jobs.
- To watch: if a part ever needs its own life (another team, separate releases), it can be
  split out with its history (`git subtree split` or `git filter-repo`) through a new ADR.
