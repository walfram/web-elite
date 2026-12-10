import {canLoadCommodityUnit, cargoMassGrams, commodityUnitMassGrams, cargoTonnesLabel} from "@/classic-elite/cargo.ts";
import {commodityList, Unit} from "@/classic-elite/commodities.ts";
import {expect, test} from "vitest";

const computer = commodityList().find(item => item.name === "Computers")!;
const gold = commodityList().find(item => item.name === "Gold")!;
const gemStones = commodityList().find(item => item.name === "Gem-Stones")!;

test("converts commodity units to cargo weight", () => {
  expect(computer.unit).toBe(Unit.TONNES);
  expect(commodityUnitMassGrams(computer)).toBe(1_000_000);
  expect(commodityUnitMassGrams(gold)).toBe(1_000);
  expect(commodityUnitMassGrams(gemStones)).toBe(1);
});

test("counts repeated drops as weight in the same commodity stack", () => {
  const cargo = {Computers: 5};

  expect(cargoMassGrams(cargo)).toBe(5_000_000);
  expect(cargoTonnesLabel(cargo)).toBe("5 t");
});

test("rejects a unit that would exceed cargo capacity", () => {
  expect(canLoadCommodityUnit(computer, 20, {Computers: 19})).toBe(true);
  expect(canLoadCommodityUnit(computer, 20, {Computers: 20})).toBe(false);
  expect(canLoadCommodityUnit(computer, 0, {})).toBe(false);
});

test("small units count toward cargo capacity", () => {
  expect(canLoadCommodityUnit(gemStones, 20, {Computers: 20})).toBe(false);
  expect(cargoMassGrams({Computers: 19, "Gem-Stones": 1})).toBe(19_000_001);
  expect(cargoTonnesLabel({Gold: 1})).toBe("0.001 t");
});
