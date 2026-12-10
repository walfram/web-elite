import {useDraggable} from "@dnd-kit/react";
import {canLoadCommodityUnit} from "@/classic-elite/cargo.ts";
import {localMarket, Unit} from "@/classic-elite/commodities.ts";
import type {MarketOffer} from "@/classic-elite/commodities.ts";
import type {Planet} from "@/classic-elite/classic-elite.ts";
import type {Ship} from "@/classic-elite/ships.ts";
import type {CargoManifest} from "@/classic-elite/cargo.ts";

export interface CommodityDragData {
  kind: "commodity";
  commodityName: string;
}

function unitLabel(unit: Unit): string {
  switch (unit) {
    case Unit.TONNES:
      return "t";
    case Unit.KILOGRAMS:
      return "kg";
    case Unit.GRAMS:
      return "g";
  }
}

function DraggableMarketGood({
  offer,
  ship,
  cargo
}: {
  offer: MarketOffer;
  ship: Ship | undefined;
  cargo: CargoManifest;
}) {
  const canLoad = ship !== undefined &&
    offer.localQuantity > 0 &&
    canLoadCommodityUnit(offer.commodity, ship.max_cargo_tc, cargo);
  const {ref, handleRef, isDragging} = useDraggable<CommodityDragData>({
    id: `commodity-${offer.commodity.name}`,
    data: {kind: "commodity", commodityName: offer.commodity.name},
    disabled: !canLoad
  });

  return (
    <li
      ref={ref}
      className="market-good-item"
      data-dragging={isDragging}
      data-available={offer.localQuantity > 0}
    >
      <button
        ref={handleRef}
        type="button"
        className="market-good-drag-handle"
        aria-label={`Drag one unit of ${offer.commodity.name}`}
        title={`Drag one unit of ${offer.commodity.name}`}
        disabled={!canLoad}
      >
        ::
      </button>
      <span className="market-good-name">{offer.commodity.name}</span>
      <span className="market-good-quantity">
        Offered: {offer.localQuantity.toLocaleString()} {unitLabel(offer.commodity.unit)}
      </span>
    </li>
  );
}

export default function MarketGoodsList({
  planet,
  ship,
  cargo
}: {
  planet: Planet;
  ship: Ship | undefined;
  cargo: CargoManifest;
}) {
  return (
    <section className="management-panel management-secondary" aria-labelledby="market-goods-title">
      <h2 id="market-goods-title">Goods offered on {planet.name}</h2>
      <p>Drag one unit of a good into the cargo hold per drop.</p>
      <ul className="market-goods-grid">
        {localMarket(planet).map(offer => {
          return (
            <DraggableMarketGood key={offer.commodity.name} offer={offer} ship={ship} cargo={cargo}/>
          );
        })}
      </ul>
    </section>
  );
}
