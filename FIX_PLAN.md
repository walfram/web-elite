# Web Elite fix plan

## Implementation status

The plan has been implemented and verified:

- Production build passes.
- ESLint passes.
- Vitest passes.
- Galaxy selection, seed guards, planet modal tabs, market fluctuation parameters, branding cleanup, test scripts, and Redux memoized selectors are connected.

This plan addresses the main gaps found during project analysis. Items are grouped by priority and include measurable completion criteria.

## P0: Correct the failing seed behavior

**Files:** `src/galaxy/seed.tsx`, `src/galaxy/seed.spec.tsx`

- Choose and document one `tweakSeed` contract.
- Prefer a pure function that returns a new seed, matching `nextSeed` and Redux usage.
- Update the seed test to assert the returned seed and verify that the input seed is not mutated.
- Keep seed values constrained to unsigned 16-bit integers.

**Exit criteria:**

- The seed test suite passes.
- Calling `tweakSeed` or `nextSeed` never mutates their input unexpectedly.

## P1: Implement galaxy selection

**Files:** `src/store/GalaxySlice.ts`, `src/store/store.ts`, `src/components/SeedForm.tsx`, `src/galaxy/seed.tsx`

- Derive Galaxy 2–8 seeds from the selected base seed using `nextSeed`.
- Store either the effective seed or a base-seed plus galaxy ID, and make the seed form and planet list use the same effective seed.
- Use the Galaxy ID to generate planets instead of leaving it disconnected.
- Confirm that Galaxy 8 and subsequent wraps return Galaxy 1 behavior after eight twists.

**Exit criteria:**

- Selecting Galaxy 1–8 produces visibly different and deterministic planet names and data.
- Re-selecting a galaxy produces the same result.

## P1: Wire planet detail modals

**Files:** `src/components/Planets.tsx`, `src/components/PlanetInfoModal.tsx`, `src/components/PlanetInfoGeneral.tsx`, `src/components/PlanetInfoMarket.tsx`, `src/components/PlanetInfoEquipment.tsx`

- Add selected planet and active-tab state to `Planets`.
- Connect the information, market, and equipment buttons to the modal.
- Implement tab switching and close behavior.
- Remove or replace placeholder logging and TODO text.
- Render only the active tab.
- Add keyboard and close-button accessibility for the modal.

**Exit criteria:**

- Every planet action opens the detail dialog on the requested tab.
- The close control and supported keyboard behavior dismiss the dialog.
- Switching tabs updates the displayed content.

## P1: Validate seed inputs

**Files:** `src/components/SeedForm.tsx`, `src/galaxy/helpers.tsx`, `src/store/GalaxySlice.ts`

- Parse only hexadecimal seed values supported by the UI.
- Clamp or reject values outside `0x0000` through `0xFFFF`.
- Handle partial input and clearing the field without dispatching invalid state.
- Add visible validation feedback if an invalid value is entered.

**Exit criteria:**

- Every Redux seed component remains an integer from `0` to `65535`.
- Invalid input cannot silently corrupt galaxy generation.

## P2: Complete market modeling

**Files:** `src/galaxy/commodities.tsx`, `src/components/PlanetInfoMarket.tsx`

- Move market fluctuation from a hardcoded zero to a named seed or parameter.
- Define and test deterministic fluctuation behavior.
- Make quantity and price calculations independent of mutation or external state.
- Add tests for economy edge cases and `onlyBuy` commodities.

**Exit criteria:**

- `localMarketOffer` accepts or derives all market inputs explicitly.
- Commodity tests cover every buy-only and illegal commodity behavior.

## P2: Clean presentation and branding

**Files:** `index.html`, `src/components/Planets.css`, `src/pages/Layout.tsx`, `src/components/Planets.tsx`

- Replace the Vite title and favicon with Web Elite branding.
- Remove the React template appearance and use a consistent application layout.
- Remove or replace Bootstrap-only class names if Bootstrap is not added.
- Remove debug `console.log` calls.
- Improve table responsiveness and planet action labels/tooltips.

**Exit criteria:**

- The browser and app shell consistently identify Web Elite.
- No template assets or debug logs remain.
- The UI remains usable on desktop and narrow viewports.

## P2: Improve test and build integration

**Files:** `package.json`, `src/**/*.spec.tsx`

- Add `test` and `test:watch` scripts.
- Expand seed tests for `tweakSeed`, `nextSeed`, and 16-bit boundaries.
- Add tests for Galaxy 1–8 derivation, equipment filtering, and modal state once UI testing is available.
- Add test coverage for planet generation invariants and representative planet values.

**Exit criteria:**

- `npm test` runs the complete Vitest suite once.
- `npm run test:watch` starts watch mode.
- New behavior has focused tests that fail without the implementation.

## P3: Consolidate Redux-derived galaxy state

**Files:** `src/store/GalaxySlice.ts`

- Replace or remove the unused `planetsSelector` TODO.
- Use a memoized selector if planet generation is derived from state.
- Consider storing generated planets only if repeated calculations become a measurable issue.

**Exit criteria:**

- There is one clear source of truth for the effective galaxy seed.
- Planet generation is not recalculated twice through inconsistent paths.
