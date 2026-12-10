import {configureStore} from "@reduxjs/toolkit";
import {galaxySlice} from "@/app/state/galaxySlice.ts";
import {shipSlice} from "@/app/state/shipSlice.ts";

export const store = configureStore({
  reducer: {
    galaxy: galaxySlice.reducer,
    ship: shipSlice.reducer
  },
  devTools: true
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
