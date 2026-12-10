import {useDraggable} from "@dnd-kit/react";
import {availableEquipment, type PurchasableEquipment} from "@/classic-elite/equipment.ts";
import type {EquipmentKey} from "@/classic-elite/equipment.ts";
import type {Planet} from "@/classic-elite/classic-elite.ts";
import type {Ship} from "@/classic-elite/ships.ts";

export interface OutfittingDragData {
  kind: "equipment";
  equipmentKey: EquipmentKey;
}

function EquipmentSource({
  equipment,
  compatible,
  installed
}: {
  equipment: PurchasableEquipment;
  compatible: boolean;
  installed: boolean;
}) {
  const disabled = !compatible || installed;
  const {ref, handleRef, isDragging} = useDraggable<OutfittingDragData>({
    id: `equipment-${equipment.key}`,
    data: {kind: "equipment", equipmentKey: equipment.key},
    disabled
  });

  return (
    <li ref={ref} className="outfitting-equipment-item" data-dragging={isDragging}>
      <button
        ref={handleRef}
        type="button"
        className="outfitting-drag-handle"
        aria-label={`Drag ${equipment.name}`}
        title={`Drag ${equipment.name}`}
        disabled={disabled}
      >
        ::
      </button>
      <span className="outfitting-equipment-name">{equipment.name}</span>
      <span className="outfitting-equipment-status">
        {installed ? "Installed" : compatible ? "Installable" : "Not compatible"}
      </span>
    </li>
  );
}

export default function EquipmentSourceList({
  planet,
  ship,
  installedEquipment
}: {
  planet: Planet;
  ship: Ship | undefined;
  installedEquipment: readonly EquipmentKey[];
}) {
  return (
    <section className="management-panel management-secondary" aria-labelledby="outfitting-equipment-title">
      <h2 id="outfitting-equipment-title">Equipment offered</h2>
      <p>Drag compatible equipment to the ship configuration.</p>
      <ul className="outfitting-equipment-grid">
        {availableEquipment(planet).map(equipment => {
          const compatible = ship?.installable_equipment.includes(equipment.key) ?? false;
          const installed = installedEquipment.includes(equipment.key);

          return (
            <EquipmentSource
              key={equipment.key}
              equipment={equipment}
              compatible={compatible}
              installed={installed}
            />
          );
        })}
      </ul>
    </section>
  );
}
