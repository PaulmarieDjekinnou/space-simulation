# Frontend

Angular app for the 3D solar system simulator (client-side only, no SSR).
Run all commands from this `frontend/` directory.

```bash
npm ci                      # install dependencies from package-lock.json
npm start                   # dev server on http://localhost:4200 (ng serve)
npm test                    # unit tests (Vitest), watch mode
npx ng test --watch=false   # single test run, as used in CI
npm run lint                # ESLint (angular-eslint)
npm run build               # production build into dist/
```
