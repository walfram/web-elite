
// code adapted from https://github.com/richcarl/txtelite/blob/master/txtelite.c
// and https://wiki.alioth.net/index.php/Commodities.plist

import {Planet} from "@/classic-elite/classic-elite.ts";

export const Unit = {
  TONNES: "TONNES",
  KILOGRAMS: "KILOGRAMS",
  GRAMS: "GRAMS"
} as const;

export type Unit = (typeof Unit)[keyof typeof Unit];

export interface Commodity {
  readonly basePrice: number;
  readonly gradient: number;
  readonly baseQuantity: number;
  readonly maskByte: number;
  readonly unit: Unit;
  readonly name: string;
  readonly illegal: boolean;
  readonly onlyBuy: boolean;
}

export function createCommodity(
  basePrice: number,
  gradient: number,
  baseQuantity: number,
  maskByte: number,
  unit: Unit,
  name: string,
  illegal = false,
  onlyBuy = false
): Commodity {
  return Object.freeze({
    basePrice,
    gradient,
    baseQuantity,
    maskByte,
    unit,
    name,
    illegal,
    onlyBuy
  });
}

const commodities: readonly Commodity[] = Object.freeze([
  createCommodity(0x13, -0x02, 0x06, 0x01, Unit.TONNES, "Food"),
  createCommodity(0x14, -0x01, 0x0A, 0x03, Unit.TONNES, "Textiles"),
  createCommodity(0x41, -0x03, 0x02, 0x07, Unit.TONNES, "Radioactives"),
  createCommodity(0x28, -0x05, 0xE2, 0x1F, Unit.TONNES, "Slaves", true),
  createCommodity(0x53, -0x05, 0xFB, 0x0F, Unit.TONNES, "Liquor/Wines"),
  createCommodity(0xC4, +0x08, 0x36, 0x03, Unit.TONNES, "Luxuries"),
  createCommodity(0xEB, +0x1D, 0x08, 0x78, Unit.TONNES, "Narcotics", true),
  createCommodity(0x9A, +0x0E, 0x38, 0x03, Unit.TONNES, "Computers"),
  createCommodity(0x75, +0x06, 0x28, 0x07, Unit.TONNES, "Machinery"),
  createCommodity(0x4E, +0x01, 0x11, 0x1F, Unit.TONNES, "Alloys"),
  createCommodity(0x7C, +0x0d, 0x1D, 0x07, Unit.TONNES, "Firearms", true),
  createCommodity(0xB0, -0x09, 0xDC, 0x3F, Unit.TONNES, "Furs"),
  createCommodity(0x20, -0x01, 0x35, 0x03, Unit.TONNES, "Minerals"),
  createCommodity(0x61, -0x01, 0x42, 0x07, Unit.KILOGRAMS, "Gold"),
  createCommodity(0xAB, -0x02, 0x37, 0x1F, Unit.KILOGRAMS, "Platinum"),
  createCommodity(0x2D, -0x01, 0xFA, 0x0F, Unit.GRAMS, "Gem-Stones"),
  createCommodity(0x35, +0x0F, 0xC0, 0x07, Unit.TONNES, "Alien Items", false, true)
]);

export function commodityList(): readonly Commodity[] {
  return commodities;
}

export type MarketOffer = Readonly<{
  commodity: Commodity;
  localPrice: number;
  localQuantity: number;
}>;

export function localMarketOffer(economy: number, commodity: Commodity, fluct = 0) : MarketOffer {
  const product = economy * commodity.gradient;
  const changing = fluct & commodity.maskByte;
  let q = (commodity.baseQuantity + changing - product) & 0xFF;

  if (q & 0x80)
    q = 0x00;

  let quantity = q & 0x3f;
  if (commodity.onlyBuy)
    quantity = 0;

  q = (commodity.basePrice + changing + product) & 0xFF;

  const price = q * 4;

  return {
    localPrice: price,
    localQuantity: quantity,
    commodity: commodity
  };
}

export function localMarket(planet: Planet): readonly MarketOffer[] {
  return commodityList().map(c => localMarketOffer(planet.economy, c));
}
