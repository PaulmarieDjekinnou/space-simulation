# ADR-001 — Record significant decisions as ADRs in `docs/adr/`
Date: 2026-12-10 · Status: ACCEPTED

## Context
space-simulation is rebuilt from scratch, by me, with the goal of understanding every
important choice. It is a solo project that will grow in phases (a 3D solar system
first, then rovers, messaging, persistence), so decisions made now will be questioned
months later, with the context lost.

## Options considered
| Option | Pros | Cons |
|---|---|---|
| A (chosen). One ADR file per decision, in the repository | versioned with the code, reviewed in the same PR, keeps the rejected options | writing time for each decision |
| B. Notes in the README | a single file | mixes usage docs with history; rejected options disappear |
| C. External wiki or notes app | easy to edit | lives outside the repository and drifts from the code |
| D. No written decisions | no cost | the reasons are lost, the code becomes a black box |

## Decision
Every decision that fails the test "can I undo it in less than a day?", or that shapes
other choices, gets an ADR in `docs/adr/`, written with the format and rules of
`docs/adr/README.md` and merged in the same PR as the change it describes.

## Consequences
- Positive: the reasons behind the project stay readable, including what was rejected;
  writing the options table forces a comparison before choosing.
- Accepted negatives: about 30 minutes of writing per significant decision.
- To watch: a significant change merged without an ADR; check for one in every PR review.
