import {Commodity, Unit, commodityList} from "@/classic-elite/commodities.ts";

export type CargoManifest = Readonly<Record<string, number>>;

export function commodityUnitMassGrams(commodity: Commodity): number {
  switch (commodity.unit) {
    case Unit.TONNES:
      return 1_000_000;
    case Unit.KILOGRAMS:
      return 1_000;
    case Unit.GRAMS:
      return 1;
  }
}

export function cargoMassGrams(cargo: CargoManifest): number {
  return Object.entries(cargo).reduce((total, [name, quantity]) => {
    const commodity = commodityList().find(item => item.name === name);
    return commodity ? total + commodityUnitMassGrams(commodity) * quantity : total;
  }, 0);
}

export function canLoadCommodityUnit(
  commodity: Commodity,
  maxCargoTonnes: number,
  cargo: CargoManifest
): boolean {
  if (!Number.isFinite(maxCargoTonnes) || maxCargoTonnes <= 0) {
    return false;
  }

  const capacityGrams = maxCargoTonnes * 1_000_000;
  return cargoMassGrams(cargo) + commodityUnitMassGrams(commodity) <= capacityGrams;
}

export function cargoQuantityLabel(commodity: Commodity, quantity: number): string {
  const unitLabel = commodity.unit === Unit.TONNES
    ? "t"
    : commodity.unit === Unit.KILOGRAMS
      ? "kg"
      : "g";

  return `${quantity.toLocaleString()} ${unitLabel}`;
}

export function cargoTonnesLabel(cargo: CargoManifest): string {
  const tonnes = cargoMassGrams(cargo) / 1_000_000;
  return `${tonnes.toFixed(6).replace(/\.?0+$/, "")} t`;
}
