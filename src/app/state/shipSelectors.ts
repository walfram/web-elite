import type {RootState} from "@/app/store.ts";
import {shipDataset} from "@/classic-elite/ships.ts";

export const selectedShipSelector = (state: RootState) =>
  shipDataset.ships.find(ship => ship.name === state.ship.selectedShipName);

const emptyLoadout = {
  installedEquipment: [],
  cargo: {}
} as const;

export const selectedShipLoadoutSelector = (state: RootState) =>
  state.ship.loadouts[state.ship.selectedShipName] ?? emptyLoadout;
