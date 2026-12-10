import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {canLoadCommodityUnit} from "@/classic-elite/cargo.ts";
import {commodityList} from "@/classic-elite/commodities.ts";
import type {EquipmentKey} from "@/classic-elite/equipment.ts";
import {shipDataset} from "@/classic-elite/ships.ts";

interface ShipLoadout {
  installedEquipment: EquipmentKey[];
  cargo: Record<string, number>;
}

interface ShipState {
  selectedShipName: string;
  loadouts: Record<string, ShipLoadout>;
}

const initialState: ShipState = {
  selectedShipName: shipDataset.ships[0]?.name ?? "",
  loadouts: {}
};

function currentShip(state: ShipState) {
  return shipDataset.ships.find(ship => ship.name === state.selectedShipName);
}

function currentLoadout(state: ShipState): ShipLoadout {
  return state.loadouts[state.selectedShipName] ??= {
    installedEquipment: [],
    cargo: {}
  };
}

export const shipSlice = createSlice({
  name: "ship",
  initialState,
  reducers: {
    selectShip: (state, action: PayloadAction<string>) => {
      if (shipDataset.ships.some(ship => ship.name === action.payload)) {
        state.selectedShipName = action.payload;
      }
    },
    installEquipment: (state, action: PayloadAction<EquipmentKey>) => {
      const ship = currentShip(state);
      if (!ship?.installable_equipment.includes(action.payload)) {
        return;
      }

      const loadout = currentLoadout(state);
      if (!loadout.installedEquipment.includes(action.payload)) {
        loadout.installedEquipment.push(action.payload);
      }
    },
    removeEquipment: (state, action: PayloadAction<EquipmentKey>) => {
      const loadout = currentLoadout(state);
      loadout.installedEquipment = loadout.installedEquipment.filter(key => key !== action.payload);
    },
    loadCommodityUnit: (state, action: PayloadAction<string>) => {
      const ship = currentShip(state);
      const commodity = commodityList().find(item => item.name === action.payload);
      if (!ship || !commodity) {
        return;
      }

      const currentCargo = state.loadouts[state.selectedShipName]?.cargo ?? {};
      if (!canLoadCommodityUnit(commodity, ship.max_cargo_tc, currentCargo)) {
        return;
      }

      const cargo = currentLoadout(state).cargo;
      cargo[commodity.name] = (cargo[commodity.name] ?? 0) + 1;
    }
  }
});

export const {selectShip, installEquipment, removeEquipment, loadCommodityUnit} = shipSlice.actions;
