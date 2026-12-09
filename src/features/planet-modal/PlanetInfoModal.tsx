import {Planet} from "@/classic-elite/classic-elite.ts";
import PlanetInfoGeneral from "@/features/planet-modal/PlanetInfoGeneral.tsx";
import PlanetInfoEquipment from "@/features/planet-modal/PlanetInfoEquipment.tsx";
import PlanetInfoMarket from "@/features/planet-modal/PlanetInfoMarket.tsx";
import {useEffect} from "react";
import "@/features/planet-modal/PlanetInfoModal.css";

export type ActiveTab = "general" | "market" | "equipment";

type PlanetInfoModalProps = {
  planet: Planet;
  callback: () => void;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
};

export default function PlanetInfoModal({planet, callback, activeTab, onTabChange}: PlanetInfoModalProps) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        callback();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [callback]);

  return (
    <div className="planet-modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) callback();
    }}>
      <div className="planet-modal" role="dialog" aria-modal="true" aria-labelledby="planet-modal-title">
        <div className="planet-modal-header">
          <h2 id="planet-modal-title">{planet.name}</h2>
          <button type="button" aria-label="Close planet information" onClick={callback}>Close</button>
        </div>

        <div className="planet-modal-tabs" role="tablist" aria-label="Planet information">
          <button type="button" role="tab" aria-selected={activeTab === "general"} onClick={() => onTabChange("general")}>General</button>
          <button type="button" role="tab" aria-selected={activeTab === "market"} onClick={() => onTabChange("market")}>Market</button>
          <button type="button" role="tab" aria-selected={activeTab === "equipment"} onClick={() => onTabChange("equipment")}>Equipment</button>
        </div>
        <div className="planet-modal-content">
          {activeTab === "general" && <PlanetInfoGeneral planet={planet}/>}
          {activeTab === "market" && <PlanetInfoMarket planet={planet}/>}
          {activeTab === "equipment" && <PlanetInfoEquipment planet={planet}/>}
        </div>
      </div>
    </div>
  );
}
