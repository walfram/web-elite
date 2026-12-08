import {expect, test } from "vitest";
import {Commodity, commodityList, createCommodity, localMarketOffer, Unit} from "@/features/galaxy/model/commodities.ts";

const commodity = createCommodity(0x41, -0x03, 0x02, 0x07, Unit.TONNES, "Radioactives");

test("should return correct local market offer for economy = 0 (rich ind) onrira", () => {
  const localOffer = localMarketOffer(0, commodity);

  expect(localOffer.localPrice).toBe(260);
  expect(localOffer.localQuantity).toBe(2)
});

test("should return correct local market offer for economy = 5 (rich arg) lave", () => {
  const localOffer = localMarketOffer(5, commodity);

  expect(localOffer.localPrice).toBe(200);
  expect(localOffer.localQuantity).toBe(17);
});

test("commodities contain legal and illegal stuff", () => {
  const commodities = commodityList();

  const legal = commodities.filter((c) => !c.illegal);
  expect(legal.length).toBe(14);

  const illegal = commodities.filter((c) => c.illegal);
  expect(illegal.length).toBe(3);
});

test("should return complete list of commodities", () => {
  const commodities: readonly Commodity[] = commodityList();
  expect(commodities.length).toBe(17);
});

test("should apply market fluctuation explicitly", () => {
  const localOffer = localMarketOffer(0, commodity, 0x07);

  expect(localOffer.localPrice).toBe(288);
  expect(localOffer.localQuantity).toBe(9);
});

test("should create only-buy commodities with no local quantity", () => {
  const alienItems = createCommodity(0x35, 0x0F, 0xC0, 0x07, Unit.TONNES, "Alien Items", false, true);

  expect(localMarketOffer(0, alienItems).localQuantity).toBe(0);
});

test("should expose immutable commodity values", () => {
  expect(Object.isFrozen(commodity)).toBe(true);
});
