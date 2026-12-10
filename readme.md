# Web Elite

Web Elite is a React and TypeScript prototype that recreates elements of the Classic Elite galaxy: deterministic 256-planet generation, planet characteristics, local markets, and available equipment.

## Features

- Generate the classic Elite seed or a random 16-bit seed.
- Generate and display a 256-planet galaxy.
- View planet name, coordinates, government, economy, technology level, population, productivity, radius, and species.
- Calculate commodity prices and quantities for local planetary markets.
- Filter equipment according to the planet's technology level.
- Outfit ships with equipment offered by a selected planet, subject to ship compatibility.
- Load offered goods into ship cargo holds using one-unit drag-and-drop, with capacity measured by weight.
- Generate subsequent galaxies with the Elite seed-twisting implementation.

## Technology

- React 19
- TypeScript 6
- Vite 8
- Redux Toolkit and React Redux
- React Router
- Vitest 5
- ESLint 10

## Getting started

Requirements:

- Node.js 24 or newer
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
npm test         # Run the unit tests once
npm run test:watch # Run Vitest in watch mode
npm run preview  # Preview the production build locally
```

## Project structure

- `src/main.tsx` - application entry point
- `src/app/` - application router, shared Redux state/store, and typed Redux hooks
- `src/pages/` - page-level layout components
- `src/features/index.ts` - public exports for feature UI
- `src/features/planets/` - planet UI and Redux state
- `src/features/planet-modal/` - planet detail modal and its sections
- `src/features/seed-form/` - seed and galaxy selection form
- `src/features/galaxy-map/` - responsive galaxy map
- `src/features/formatting/` - shared value-formatting components
- `src/classic-elite/` - Classic Elite domain logic and data with unit tests
- `src/styles/` - global and shared layout styles

## Current status

The galaxy-generation and data-domain logic is covered by unit tests. The planet modal, Galaxy 1–8 selection, seed validation, and explicit market fluctuation parameter are implemented.

The project build, lint, and unit-test suite pass. 

## Testing

Vitest is used for deterministic generation and economy/equipment calculations. Run it with:

```powershell
npm test
```
