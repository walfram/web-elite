import {createSelector} from "@reduxjs/toolkit";
import type {RootState} from "@/app/store.ts";
import {galaxy} from "@/classic-elite/classic-elite.ts";
import {nextSeed} from "@/classic-elite/seed.ts";

export const effectiveSeedSelector = createSelector(
  [(state: RootState) => state.galaxy.seed, (state: RootState) => state.galaxy.galaxyId],
  (seed, galaxyId) => {
    let effectiveSeed = {...seed};
    for (let i = 0; i < galaxyId; i++) {
      effectiveSeed = nextSeed(effectiveSeed);
    }
    return effectiveSeed;
  }
);

export const planetsSelector = createSelector(
  [effectiveSeedSelector],
  (seed) => galaxy(seed)
);
