import {Planet} from "../galaxy/classic-elite.tsx";
import PlanetInfoGeneral from "./PlanetInfoGeneral.tsx";
import PlanetInfoEquipment from "./PlanetInfoEquipment.tsx";
import PlanetInfoMarket from "./PlanetInfoMarket.tsx";
import {useEffect, useState} from "react";

export type ActiveTab = "general" | "market" | "equipment";

type PlanetInfoModalProps = {
  planet: Planet;
  callback: () => void;
  activeTab: ActiveTab;
};

export default function PlanetInfoModal({planet, callback, activeTab}: PlanetInfoModalProps) {
  const [tab, setTab] = useState<ActiveTab>(activeTab);

  useEffect(() => {
    setTab(activeTab);
  }, [activeTab]);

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
          <button type="button" role="tab" aria-selected={tab === "general"} onClick={() => setTab("general")}>General</button>
          <button type="button" role="tab" aria-selected={tab === "market"} onClick={() => setTab("market")}>Market</button>
          <button type="button" role="tab" aria-selected={tab === "equipment"} onClick={() => setTab("equipment")}>Equipment</button>
        </div>
        <div className="planet-modal-content">
          {tab === "general" && <PlanetInfoGeneral planet={planet}/>}
          {tab === "market" && <PlanetInfoMarket planet={planet}/>}
          {tab === "equipment" && <PlanetInfoEquipment planet={planet}/>}
        </div>
      </div>
    </div>
  );
}
