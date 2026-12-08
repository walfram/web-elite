import {createSlice, PayloadAction, createSelector} from "@reduxjs/toolkit";
import {classicSeed, nextSeed, Seed} from "../galaxy/seed.tsx";
import {galaxy} from "../galaxy/classic-elite.tsx";
import {RootState} from "./store.ts";

type GalaxyState = {
  seed: Seed;
  galaxyId: number;
}

const initialGalaxyState: GalaxyState = {
  seed: classicSeed(),
  galaxyId: 0
}

export const GalaxySlice = createSlice({
  name: "GalaxySlice",
  initialState: initialGalaxyState,
  reducers: {
    switchToClassicSeed: (state) => {
      state.seed = classicSeed();
      state.galaxyId = 0;
    },
    switchToRandomSeed: (state) => {
      state.seed = {
        w0: Math.floor(Math.random() * 65536),
        w1: Math.floor(Math.random() * 65536),
        w2: Math.floor(Math.random() * 65536)
      };
      state.galaxyId = 0;
    },
    changeW0: (state, action: PayloadAction<number>) => {
      state.seed.w0 = clampSeedValue(action.payload);
    },
    changeW1: (state, action: PayloadAction<number>) => {
      state.seed.w1 = clampSeedValue(action.payload);
    },
    changeW2: (state, action: PayloadAction<number>) => {
      state.seed.w2 = clampSeedValue(action.payload);
    },
    changeGalaxyId: (state, action: PayloadAction<number>) => {
      state.galaxyId = Number.isFinite(action.payload)
        ? Math.min(7, Math.max(0, Math.floor(action.payload)))
        : 0;
    }
  }
});

export const {
  switchToClassicSeed, switchToRandomSeed, changeW0, changeW1, changeW2, changeGalaxyId
} = GalaxySlice.actions;

function clampSeedValue(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  return Math.min(0xFFFF, Math.max(0, Math.floor(value)));
}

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
