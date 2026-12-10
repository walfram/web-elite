import {loadCommodityUnit, selectShip, shipSlice} from "@/app/state/shipSlice.ts";
import {installEquipment} from "@/app/state/shipSlice.ts";
import {expect, test} from "vitest";

test("stores repeated commodity drops as one weight-counted stack", () => {
  let state = shipSlice.reducer(undefined, {type: "init"});
  state = shipSlice.reducer(state, selectShip("Cobra Mk.3"));

  for (let i = 0; i < 5; i++) {
    state = shipSlice.reducer(state, loadCommodityUnit("Computers"));
  }

  expect(state.loadouts["Cobra Mk.3"]?.cargo.Computers).toBe(5);

  state = shipSlice.reducer(state, selectShip("Viper"));
  state = shipSlice.reducer(state, loadCommodityUnit("Computers"));
  expect(state.loadouts.Viper).toBeUndefined();
});

test("does not load goods beyond the selected ship's cargo capacity", () => {
  let state = shipSlice.reducer(undefined, {type: "init"});
  state = shipSlice.reducer(state, selectShip("Cobra Mk.3"));

  for (let i = 0; i < 21; i++) {
    state = shipSlice.reducer(state, loadCommodityUnit("Computers"));
  }

  expect(state.loadouts["Cobra Mk.3"]?.cargo.Computers).toBe(20);
});

test("prevents fitting equipment that the selected ship does not support", () => {
  let state = shipSlice.reducer(undefined, {type: "init"});
  state = shipSlice.reducer(state, selectShip("Adder"));
  state = shipSlice.reducer(state, installEquipment("naval_energy_unit"));
  expect(state.loadouts.Adder).toBeUndefined();

  state = shipSlice.reducer(state, installEquipment("pulse_laser"));
  expect(state.loadouts.Adder?.installedEquipment).toEqual(["pulse_laser"]);
});

test("preserves each ship's cargo while switching selected ships", () => {
  let state = shipSlice.reducer(undefined, {type: "init"});
  state = shipSlice.reducer(state, selectShip("Cobra Mk.3"));
  state = shipSlice.reducer(state, loadCommodityUnit("Computers"));
  state = shipSlice.reducer(state, selectShip("Adder"));
  state = shipSlice.reducer(state, selectShip("Cobra Mk.3"));

  expect(state.loadouts["Cobra Mk.3"]?.cargo.Computers).toBe(1);
});
