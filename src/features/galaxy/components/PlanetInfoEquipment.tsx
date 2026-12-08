import {Planet} from "@/features/galaxy/model/classic-elite.ts";
import {availableEquipment} from "@/features/galaxy/model/equipment.ts";
import FormattedPrice from "@/features/galaxy/components/FormattedPrice.tsx";

export default function PlanetInfoEquipment({planet} : {planet: Planet}) {
  return (
    <div>
      <div>

        <table>
          <thead>
          <tr>
            <th>name</th>
            <th className="text-end">price</th>
          </tr>
          </thead>
          <tbody>
          {availableEquipment(planet).map((eq, idx) => {
            return (
              <tr key={"eq" + idx}>
                <td>{eq.name}</td>
                <td className="text-end"><FormattedPrice value={eq.price} /></td>
              </tr>
            );
          })}
          </tbody>
        </table>

      </div>
    </div>
  );
}
