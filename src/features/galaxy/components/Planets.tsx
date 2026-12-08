import {economyOf, governmentOf, Planet, speciesOf} from "@/features/galaxy/model/classic-elite.ts";
import {useAppSelector} from "@/app/store.ts";
import {planetsSelector} from "@/features/galaxy/state/selectors.ts";
import {useState} from "react";
import PlanetInfoModal, {ActiveTab} from "@/features/galaxy/components/PlanetInfoModal.tsx";
import "@/features/galaxy/components/Planets.css";

export default function Planets() {
  const planets = useAppSelector(planetsSelector);
  const [selectedPlanet, setSelectedPlanet] = useState<Planet | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>("general");

  function openPlanet(planet: Planet, tab: ActiveTab) {
    setSelectedPlanet(planet);
    setActiveTab(tab);
  }

  return (
      <>
        <div className="planet-table-wrapper">
        <table className={"planet-list-table"}>
          <thead>
          <tr>
            <th>#</th>
            <th>name</th>
            <th>x:y</th>
            <th>radius</th>
            <th>government</th>
            <th>economy</th>
            <th>tech level</th>
            <th>population</th>
            <th>productivity</th>
            <th>species</th>
            <th style={{width: "150px"}}>view</th>
          </tr>
          </thead>
          <tbody>
          {planets.map((planet) => (
            <PlanetRow planet={planet} key={planet.id} onOpen={openPlanet}/>
          ))}
          </tbody>
        </table>
        </div>
        {selectedPlanet &&
          <PlanetInfoModal
            planet={selectedPlanet}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            callback={() => setSelectedPlanet(null)}
          />
        }
      </>
  );
}

type PlanetRowProps = {
  planet: Planet;
  onOpen: (planet: Planet, tab: ActiveTab) => void;
}

function PlanetRow({planet, onOpen}: PlanetRowProps) {
  return (
      <tr>
        <td>{planet.id}</td>
        <td>{planet.name}</td>
        <td>{planet.position.x}:{planet.position.y}</td>
        <td>{planet.radius}</td>
        <td>{governmentOf(planet.government)}</td>
        <td>{economyOf(planet.economy)}</td>
        <td>{planet.techLevel + 1}</td>
        <td>{planet.population}</td>
        <td>{planet.productivity}</td>
        <td>{speciesOf(planet.species)}</td>
        <td className={"buttons"}>
          <button
            type="button"
            aria-label={`View ${planet.name} general information`}
            title="General information"
            onClick={() => onOpen(planet, "general")}
            className={"information"}
          ></button>
          <button
            type="button"
            aria-label={`View ${planet.name} market`}
            title="Market"
            onClick={() => onOpen(planet, "market")}
            className={"market"}
          ></button>
          <button
            type="button"
            aria-label={`View ${planet.name} equipment`}
            title="Equipment"
            onClick={() => onOpen(planet, "equipment")}
            className={"equipment"}
          ></button>
        </td>
      </tr>
  );
}
