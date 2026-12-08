import {Planet} from "@/features/galaxy/model/classic-elite.ts";

export type Equipment = {
  readonly name: string;
  readonly minTechLevel: number;
  readonly price: number;
};

const items: readonly Equipment[] = Object.freeze([
  {name: "Fuel", minTechLevel: 1, price: 2},
  {name: "Missile", minTechLevel: 2, price: 300},
  {name: "Cargo Bay Expansion", minTechLevel: 2, price: 4000},
  {name: "ECM System", minTechLevel: 3, price: 6000},
  {name: "Pulse Laser", minTechLevel: 4, price: 4000},
  {name: "Beam Laser", minTechLevel: 5, price: 10000},
  {name: "Fuel Scoops", minTechLevel: 6, price: 5250},
  {name: "Escape Pod", minTechLevel: 7, price: 10000},
  {name: "Energy Bomb", minTechLevel: 8, price: 9000},
  {name: "Extra Energy Unit", minTechLevel: 9, price: 15000},
  {name: "Docking Computers", minTechLevel: 10, price: 15000},
  {name: "Galactic Hyper-drive", minTechLevel: 11, price: 50000},
  {name: "Military Laser", minTechLevel: 11, price: 60000},
  {name: "Mining Laser", minTechLevel: 11, price: 8000}
]);

export function equipmentList(): readonly Equipment[] {
  return items;
}

export function availableEquipment(planet: Planet): readonly Equipment[] {
  return items.filter(eq => eq.minTechLevel <= planet.techLevel + 1);
}

