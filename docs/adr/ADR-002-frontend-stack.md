# ADR-002 — Frontend: Angular for the application, Three.js for the 3D scene
Date: 2026-12-10 · Status: ACCEPTED

## Context
Phase 1 is a 3D solar system in the browser: the Sun at the centre and the planets at
their real current positions, with some controls around the scene (date, speed, planet
details). I am mainly a backend developer: I know some Angular and almost no Three.js.
Any frontend stack would work; what matters is learning the 3D part, not fighting
the application framework at the same time.

## Options considered
| Option | Pros | Cons |
|---|---|---|
| A (chosen). Angular + Three.js | Angular already partly known; TypeScript, strong structure; Three.js is the most widely used WebGL library, with many examples | Three.js is imperative and lives outside Angular's change detection: the bridge between the two must be written by hand |
| B. React + react-three-fiber | the scene is written as components; large ecosystem | React to learn on top of 3D; the wrapper hides how Three.js works |
| C. Plain TypeScript + Vite + Three.js | smallest stack, nothing between me and Three.js | the UI around the scene (forms, panels, routing) is built by hand |
| D. Babylon.js | full engine written in TypeScript; built-in physics (Havok plugin), inspector, large-world rendering | smaller community and fewer examples; does more for me, so I see less of how the scene works; its physics is not needed in phase 1 (positions come from Kepler's equation, not from a physics engine) |

## Decision
The frontend is an Angular application; the 3D scene is rendered with Three.js inside
an Angular component.

## Consequences
- Positive: only one new technology to learn (Three.js); Angular gives structure for the
  UI that will grow in later phases (rovers, missions).
- Accepted negatives: the render loop must run outside Angular's change detection to
  avoid re-checking the whole app 60 times per second.
- To watch: frame rate as the number of objects grows (planets, moons, later rovers).
- To watch: Three.js has no physics; when the rover phase starts, a physics engine
  (e.g. Rapier) gets its own ADR. Precision at solar-system distances is handled by hand.
