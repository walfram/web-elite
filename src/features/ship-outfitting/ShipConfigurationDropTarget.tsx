import {useDroppable} from "@dnd-kit/react";
import {equipmentList} from "@/classic-elite/equipment.ts";
import type {EquipmentKey} from "@/classic-elite/equipment.ts";
import type {Ship} from "@/classic-elite/ships.ts";
import type {OutfittingDragData} from "@/features/ship-outfitting/EquipmentSourceList.tsx";

export const shipConfigurationDropId = "ship-configuration-drop";

export default function ShipConfigurationDropTarget({
  ship,
  installedEquipment,
  onRemoveEquipment
}: {
  ship: Ship | undefined;
  installedEquipment: readonly EquipmentKey[];
  onRemoveEquipment: (key: EquipmentKey) => void;
}) {
  const {ref, isDropTarget} = useDroppable<OutfittingDragData>({
    id: shipConfigurationDropId,
    disabled: !ship
  });
  const installedItems = equipmentList().filter(item => installedEquipment.includes(item.key));

  return (
    <section
      ref={ref}
      className="management-panel management-primary outfitting-drop-target"
      data-drop-target={isDropTarget}
      aria-labelledby="ship-configuration-title"
    >
      <h2 id="ship-configuration-title">Ship configuration</h2>
      {ship ? (
        <>
          <p>{ship.name} · Cargo capacity: {ship.max_cargo_tc} t</p>
          <p className="outfitting-drop-hint" aria-live="polite">
            Drop compatible equipment here to install it.
          </p>
          {installedItems.length > 0 ? (
            <ul className="outfitting-installed-list">
              {installedItems.map(item => (
                <li key={item.key}>
                  <span>{item.name}</span>
                  <button
                    type="button"
                    className="outfitting-remove-button"
                    onClick={() => onRemoveEquipment(item.key)}
                    aria-label={`Remove ${item.name}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p>No equipment installed.</p>
          )}
        </>
      ) : (
        <p>No ship selected.</p>
      )}
    </section>
  );
}
