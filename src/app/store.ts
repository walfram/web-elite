import {configureStore} from "@reduxjs/toolkit";
import {galaxySlice} from "@/app/state/galaxySlice.ts";

export const store = configureStore({
  reducer: {
    galaxy: galaxySlice.reducer
  },
  devTools: true
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
