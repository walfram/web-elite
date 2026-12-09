import {Planet} from "@/classic-elite/classic-elite.ts";

export type EquipmentKey =
  | "fuel"
  | "missile"
  | "large_cargo_bay"
  | "ecm_system"
  | "pulse_laser"
  | "beam_laser"
  | "fuel_scoops"
  | "escape_pod"
  | "energy_bomb"
  | "extra_energy_unit"
  | "docking_computers"
  | "galactic_hyperdrive"
  | "military_laser"
  | "mining_laser"
  | "naval_energy_unit"
  | "thargoid_laser"
  | "thargon_drone_bay";

export type Equipment = {
  readonly key: EquipmentKey;
  readonly name: string;
  readonly minTechLevel: number | null;
  readonly price: number | null;
};

export type PurchasableEquipment = Equipment & {
  readonly minTechLevel: number;
  readonly price: number;
};

const items: readonly Equipment[] = Object.freeze([
  {key: "fuel", name: "Fuel", minTechLevel: 1, price: 2},
  {key: "missile", name: "Missile", minTechLevel: 2, price: 300},
  {key: "large_cargo_bay", name: "Cargo Bay Expansion", minTechLevel: 2, price: 4000},
  {key: "ecm_system", name: "ECM System", minTechLevel: 3, price: 6000},
  {key: "pulse_laser", name: "Pulse Laser", minTechLevel: 4, price: 4000},
  {key: "beam_laser", name: "Beam Laser", minTechLevel: 5, price: 10000},
  {key: "fuel_scoops", name: "Fuel Scoops", minTechLevel: 6, price: 5250},
  {key: "escape_pod", name: "Escape Pod", minTechLevel: 7, price: 10000},
  {key: "energy_bomb", name: "Energy Bomb", minTechLevel: 8, price: 9000},
  {key: "extra_energy_unit", name: "Extra Energy Unit", minTechLevel: 9, price: 15000},
  {key: "docking_computers", name: "Docking Computers", minTechLevel: 10, price: 15000},
  {key: "galactic_hyperdrive", name: "Galactic Hyper-drive", minTechLevel: 11, price: 50000},
  {key: "military_laser", name: "Military Laser", minTechLevel: 11, price: 60000},
  {key: "mining_laser", name: "Mining Laser", minTechLevel: 11, price: 8000},
  {key: "naval_energy_unit", name: "Naval Energy Unit", minTechLevel: null, price: null},
  {key: "thargoid_laser", name: "Thargoid Laser", minTechLevel: null, price: null},
  {key: "thargon_drone_bay", name: "Thargon Drone Bay", minTechLevel: null, price: null}
]);

export function equipmentList(): readonly Equipment[] {
  return items;
}

export function isEquipmentKey(value: string): value is EquipmentKey {
  return items.some(item => item.key === value);
}

export function availableEquipment(planet: Planet): readonly PurchasableEquipment[] {
  return items.filter((eq): eq is PurchasableEquipment =>
    eq.minTechLevel !== null &&
    eq.price !== null &&
    eq.minTechLevel <= planet.techLevel + 1
  );
}

