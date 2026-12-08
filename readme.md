# Web Elite

Web Elite is a React and TypeScript prototype that recreates elements of the Classic Elite galaxy: deterministic 256-planet generation, planet characteristics, local markets, and available equipment.

## Features

- Generate the classic Elite seed or a random 16-bit seed.
- Generate and display a 256-planet galaxy.
- View planet name, coordinates, government, economy, technology level, population, productivity, radius, and species.
- Calculate commodity prices and quantities for local planetary markets.
- Filter equipment according to the planet's technology level.
- Generate subsequent galaxies with the Elite seed-twisting implementation.

## Technology

- React 18
- TypeScript 5.6
- Vite 6
- Redux Toolkit and React Redux
- React Router
- Vitest
- ESLint

## Getting started

Requirements:

- Node.js 18 or newer
- npm

Install dependencies and start the development server:

```powershell
npm install
npm run dev
```

Open the URL reported by Vite, normally `http://localhost:5173`.

## Available commands

```powershell
npm run dev      # Start the Vite development server
npm run build    # Run TypeScript project builds and create a production bundle
npm run lint     # Run ESLint
npx vitest run   # Run the unit tests once
npm run preview  # Preview the production build locally
```

## Project structure

- `src/main.tsx` - application entry point and router configuration
- `src/pages/` - page-level layout components
- `src/components/` - planet table, seed form, and planet detail components
- `src/store/` - Redux store, slice, state, and selectors
- `src/galaxy/` - seeds, galaxy generation, commodities, equipment, and unit tests

## Current status

The galaxy-generation and data-domain logic is covered by unit tests, and the production build and lint checks pass. The UI is still a prototype:

- Planet detail buttons do not yet open a modal.
- Galaxy 2–8 selection is not yet connected to the generated seed.
- Seed input validation is incomplete.
- Market fluctuation is fixed at zero.
- The README and the fix backlog are tracked in [FIX_PLAN.md](FIX_PLAN.md).

## Testing

Vitest is used for deterministic generation and economy/equipment calculations. Run it with:

```powershell
npx vitest run
```
