import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {classicSeed, createSeed, normalizeSeedValue, Seed} from "@/features/galaxy/model/seed.ts";

type GalaxyState = {
  seed: Seed;
  galaxyId: number;
}

const initialGalaxyState: GalaxyState = {
  seed: classicSeed(),
  galaxyId: 0
}

export const galaxySlice = createSlice({
  name: "GalaxySlice",
  initialState: initialGalaxyState,
  reducers: {
    switchToClassicSeed: (state) => {
      state.seed = classicSeed();
      state.galaxyId = 0;
    },
    switchToRandomSeed: (state) => {
      state.seed = createSeed(
        Math.floor(Math.random() * 65536),
        Math.floor(Math.random() * 65536),
        Math.floor(Math.random() * 65536)
      );
      state.galaxyId = 0;
    },
    changeW0: (state, action: PayloadAction<number>) => {
      state.seed.w0 = normalizeSeedValue(action.payload);
    },
    changeW1: (state, action: PayloadAction<number>) => {
      state.seed.w1 = normalizeSeedValue(action.payload);
    },
    changeW2: (state, action: PayloadAction<number>) => {
      state.seed.w2 = normalizeSeedValue(action.payload);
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
} = galaxySlice.actions;


