import {isEquipmentKey} from "@/classic-elite/equipment.ts";
import type {EquipmentKey} from "@/classic-elite/equipment.ts";
import shipData from "./ships.json";

export type ShipEra = "classic_1984" | "arcelite_elite_plus";

export type ShipLaserMount = "front" | "aft" | "port" | "starboard";

export interface ShipDimensions {
  readonly width: number;
  readonly height: number;
  readonly length: number;
}

export interface Ship {
  readonly name: string;
  readonly era: ShipEra;
  readonly role: string;
  readonly price_cr: number | null;
  readonly min_tech_level: number | null;
  readonly bounty_cr: number;
  readonly hyperspace_capable: boolean;
  readonly max_fuel_ly: number;
  readonly max_cargo_tc: number;
  readonly max_flight_speed: number;
  readonly thrust: number;
  readonly max_flight_roll: number;
  readonly max_flight_pitch: number;
  readonly max_energy: number;
  readonly energy_recharge_rate: number;
  readonly laser_mounts: readonly ShipLaserMount[];
  readonly max_laser_slots: number;
  readonly max_missiles: number;
  readonly dimensions_m: ShipDimensions;
  readonly installable_equipment: readonly EquipmentKey[];
}

export interface ShipUnitsAndConventions {
  readonly source_standard: string;
  readonly max_flight_speed: string;
  readonly max_flight_roll: string;
  readonly max_flight_pitch: string;
  readonly thrust: string;
  readonly max_energy: string;
  readonly energy_recharge_rate: string;
  readonly max_cargo_tc: string;
  readonly max_fuel_ly: string;
  readonly dimensions_m: string;
  readonly laser_mounts: string;
}

export interface ShipDataset {
  readonly dataset: string;
  readonly units_and_conventions: ShipUnitsAndConventions;
  readonly ships: readonly Ship[];
}

function isShipEra(value: string): value is ShipEra {
  return value === "classic_1984" || value === "arcelite_elite_plus";
}

function isShipLaserMount(value: string): value is ShipLaserMount {
  return value === "front" || value === "aft" || value === "port" || value === "starboard";
}

function toShip(ship: typeof shipData.ships[number]): Ship {
  if (!isShipEra(ship.era)) {
    throw new Error(`Unknown ship era "${ship.era}" for "${ship.name}".`);
  }

  const laser_mounts = ship.laser_mounts.map(mount => {
    if (!isShipLaserMount(mount)) {
      throw new Error(`Unknown laser mount "${mount}" for "${ship.name}".`);
    }

    return mount;
  });

  const installable_equipment = ship.installable_equipment.map(key => {
    if (!isEquipmentKey(key)) {
      throw new Error(`Unknown equipment key "${key}" for "${ship.name}".`);
    }

    return key;
  });

  return {
    ...ship,
    era: ship.era,
    laser_mounts,
    installable_equipment
  };
}

export const shipDataset: ShipDataset = Object.freeze({
  ...shipData,
  ships: Object.freeze(shipData.ships.map(toShip))
});