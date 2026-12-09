import "./Ship.css";
import {shipDataset} from "@/classic-elite/ships.ts";

export default function Ship() {
  return (
    <main className="layout-main">
      <div className="ship-layout">
        <section className="ship-panel ship-configuration" aria-labelledby="ship-configuration-title">
          <select className="ship-select" id="ship-select" defaultValue={shipDataset.ships[0]?.name}>
            {shipDataset.ships.map(ship => (
              <option key={ship.name} value={ship.name}>{ship.name}</option>
            ))}
          </select>
        </section>
        <section className="ship-panel ship-equipment-list" aria-labelledby="ship-equipment-title">
          <h2 id="ship-equipment-title">Equipment list</h2>
        </section>
      </div>
    </main>
  );
}
