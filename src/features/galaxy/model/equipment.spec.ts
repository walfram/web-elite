import {Equipment, equipmentList} from "@/features/galaxy/model/equipment.ts";
import {expect, test} from "vitest";

test("should return equipment list", () => {
  const items : Equipment[] = equipmentList();
  expect(items.length).toBeGreaterThan(0);
})

test("should filter equipment by planet technology level", () => {
  const planet = {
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

  const items = equipmentList(planet);

  expect(items.some((item) => item.name === "Fuel")).toBe(true);
  expect(items.some((item) => item.name === "Pulse Laser")).toBe(true);
  expect(items.some((item) => item.name === "Military Laser")).toBe(false);
});
