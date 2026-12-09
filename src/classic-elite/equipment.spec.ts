import {Planet} from "@/classic-elite/classic-elite.ts";
import {availableEquipment, Equipment, equipmentList} from "@/classic-elite/equipment.ts";
import {expect, test} from "vitest";
import shipData from "./ships.json";

test("should return equipment list", () => {
  const items: readonly Equipment[] = equipmentList();
  expect(items.length).toBeGreaterThan(0);
})

test("should include every equipment key referenced by ships", () => {
  const knownKeys = new Set<string>(equipmentList().map(item => item.key));
  const shipEquipmentKeys = new Set(
    shipData.ships.flatMap(ship => ship.installable_equipment)
  );

  expect([...shipEquipmentKeys].filter(key => !knownKeys.has(key))).toEqual([]);
});

test("should filter equipment by planet technology level", () => {
  const planet: Planet = {
    id: "1",
    name: "Test",
    position: {x: 0, y: 0},
    radius: 3000,
    government: 0,
    economy: 0,
    techLevel: 3,
    population: 1,
    productivity: 1,
    species: {humanColony: true, species: 0}
  };

  const items = availableEquipment(planet);

  expect(items.some((item) => item.name === "Fuel")).toBe(true);
  expect(items.some((item) => item.name === "Pulse Laser")).toBe(true);
  expect(items.some((item) => item.name === "Military Laser")).toBe(false);
  expect(items.some((item) => item.key === "thargoid_laser")).toBe(false);
});
