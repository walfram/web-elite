import {DragDropProvider} from "@dnd-kit/react";
import {useState} from "react";
import {planetsSelector} from "@/app/state/galaxySelectors.ts";
import {loadCommodityUnit} from "@/app/state/shipSlice.ts";
import {selectedShipLoadoutSelector, selectedShipSelector} from "@/app/state/shipSelectors.ts";
import {useAppDispatch, useAppSelector} from "@/app/hooks.ts";
import PlanetSelector from "@/features/planets/PlanetSelector.tsx";
import ShipSelector from "@/features/ships/ShipSelector.tsx";
import CargoHoldDropTarget, {cargoHoldDropId} from "@/features/commodity-trading/CargoHoldDropTarget.tsx";
import MarketGoodsList, {CommodityDragData} from "@/features/commodity-trading/MarketGoodsList.tsx";
import "@/styles/ship-management.css";
import "./CommodityTrading.css";

export default function CommodityTradingPage() {
  const dispatch = useAppDispatch();
  const planets = useAppSelector(planetsSelector);
  const ship = useAppSelector(selectedShipSelector);
  const loadout = useAppSelector(selectedShipLoadoutSelector);
  const [requestedPlanetId, setRequestedPlanetId] = useState("");
  const planet = planets.find(item => item.id === requestedPlanetId) ?? planets[0];
  const planetId = planet?.id ?? "";

  return (
    <main className="layout-main">
      <h1>Trade goods</h1>
      <div className="management-controls">
        <PlanetSelector id="trade-planet" planets={planets} value={planetId} onChange={setRequestedPlanetId}/>
        <ShipSelector id="trade-ship"/>
      </div>
      {planet ? (
        <DragDropProvider<CommodityDragData>
          onDragEnd={event => {
            if (event.canceled || event.operation.target?.id !== cargoHoldDropId) {
              return;
            }

            const sourceData = event.operation.source?.data;
            if (sourceData?.kind === "commodity") {
              dispatch(loadCommodityUnit(sourceData.commodityName));
            }
          }}
        >
          <div className="management-layout">
            <MarketGoodsList planet={planet} ship={ship} cargo={loadout.cargo}/>
            <CargoHoldDropTarget ship={ship} cargo={loadout.cargo}/>
          </div>
        </DragDropProvider>
      ) : (
        <p>No planets available in this galaxy.</p>
      )}
    </main>
  );
}
