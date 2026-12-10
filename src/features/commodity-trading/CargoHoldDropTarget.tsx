import {useDroppable} from "@dnd-kit/react";
import {cargoQuantityLabel, cargoTonnesLabel} from "@/classic-elite/cargo.ts";
import type {CargoManifest} from "@/classic-elite/cargo.ts";
import {commodityList} from "@/classic-elite/commodities.ts";
import type {Ship} from "@/classic-elite/ships.ts";
import type {CommodityDragData} from "@/features/commodity-trading/MarketGoodsList.tsx";

export const cargoHoldDropId = "ship-cargo-hold-drop";

export default function CargoHoldDropTarget({
  ship,
  cargo
}: {
  ship: Ship | undefined;
  cargo: CargoManifest;
}) {
  const {ref, isDropTarget} = useDroppable<CommodityDragData>({
    id: cargoHoldDropId,
    disabled: !ship || ship.max_cargo_tc <= 0
  });
  const loadedGoods = commodityList().filter(item => (cargo[item.name] ?? 0) > 0);

  return (
    <section
      ref={ref}
      className="management-panel management-primary cargo-hold"
      data-drop-target={isDropTarget}
      aria-labelledby="cargo-hold-title"
    >
      <h2 id="cargo-hold-title">Cargo hold</h2>
      {ship ? (
        <>
          <p>
            Used: {cargoTonnesLabel(cargo)} / {ship.max_cargo_tc} t
          </p>
          {ship.max_cargo_tc > 0 ? (
            <>
              <p className="cargo-drop-hint" aria-live="polite">
                Drop one unit at a time. Repeated drops stack in one cell per good.
              </p>
              {loadedGoods.length > 0 ? (
                <ul className="cargo-stacks">
                  {loadedGoods.map(item => (
                    <li key={item.name}>
                      <span>{item.name}</span>
                      <span>{cargoQuantityLabel(item, cargo[item.name])}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>Cargo hold is empty.</p>
              )}
            </>
          ) : (
            <p>This ship has no cargo hold.</p>
          )}
        </>
      ) : (
        <p>Select a ship to use its cargo hold.</p>
      )}
    </section>
  );
}
