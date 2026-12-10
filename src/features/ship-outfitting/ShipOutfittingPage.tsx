import {DragDropProvider} from "@dnd-kit/react";
import {useState} from "react";
import {planetsSelector} from "@/app/state/galaxySelectors.ts";
import {installEquipment, removeEquipment} from "@/app/state/shipSlice.ts";
import {selectedShipLoadoutSelector, selectedShipSelector} from "@/app/state/shipSelectors.ts";
import {useAppDispatch, useAppSelector} from "@/app/hooks.ts";
import PlanetSelector from "@/features/planets/PlanetSelector.tsx";
import ShipSelector from "@/features/ships/ShipSelector.tsx";
import EquipmentSourceList, {OutfittingDragData} from "@/features/ship-outfitting/EquipmentSourceList.tsx";
import ShipConfigurationDropTarget, {shipConfigurationDropId} from "@/features/ship-outfitting/ShipConfigurationDropTarget.tsx";
import "@/styles/ship-management.css";
import "./ShipOutfitting.css";

export default function ShipOutfittingPage() {
  const dispatch = useAppDispatch();
  const planets = useAppSelector(planetsSelector);
  const ship = useAppSelector(selectedShipSelector);
  const loadout = useAppSelector(selectedShipLoadoutSelector);
  const [requestedPlanetId, setRequestedPlanetId] = useState("");
  const planet = planets.find(item => item.id === requestedPlanetId) ?? planets[0];
  const planetId = planet?.id ?? "";

  return (
    <main className="layout-main">
      <h1>Ship outfitting</h1>
      <div className="management-controls">
        <PlanetSelector id="outfitting-planet" planets={planets} value={planetId} onChange={setRequestedPlanetId}/>
        <ShipSelector id="outfitting-ship"/>
      </div>
      {planet ? (
        <DragDropProvider<OutfittingDragData>
          onDragEnd={event => {
            if (event.canceled || event.operation.target?.id !== shipConfigurationDropId) {
              return;
            }

            const sourceData = event.operation.source?.data;
            if (sourceData?.kind === "equipment") {
              dispatch(installEquipment(sourceData.equipmentKey));
            }
          }}
        >
          <div className="management-layout">
            <ShipConfigurationDropTarget
              ship={ship}
              installedEquipment={loadout.installedEquipment}
              onRemoveEquipment={key => dispatch(removeEquipment(key))}
            />
            <EquipmentSourceList
              planet={planet}
              ship={ship}
              installedEquipment={loadout.installedEquipment}
            />
          </div>
        </DragDropProvider>
      ) : (
        <p>No planets available in this galaxy.</p>
      )}
    </main>
  );
}
