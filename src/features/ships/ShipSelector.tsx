import {shipDataset} from "@/classic-elite/ships.ts";
import {selectShip} from "@/app/state/shipSlice.ts";
import {useAppDispatch, useAppSelector} from "@/app/hooks.ts";

export default function ShipSelector({id}: {id: string}) {
  const dispatch = useAppDispatch();
  const selectedShipName = useAppSelector(state => state.ship.selectedShipName);

  return (
    <label className="management-field" htmlFor={id}>
      Ship
      <select
        id={id}
        value={selectedShipName}
        onChange={event => dispatch(selectShip(event.target.value))}
      >
        {shipDataset.ships.map(ship => (
          <option key={ship.name} value={ship.name}>{ship.name}</option>
        ))}
      </select>
    </label>
  );
}
