import type {Planet} from "@/classic-elite/classic-elite.ts";

interface PlanetSelectorProps {
  readonly id: string;
  readonly planets: readonly Planet[];
  readonly value: string;
  readonly onChange: (planetId: string) => void;
}

export default function PlanetSelector({id, planets, value, onChange}: PlanetSelectorProps) {
  return (
    <label className="management-field" htmlFor={id}>
      Planet
      <select
        id={id}
        value={value}
        onChange={event => onChange(event.target.value)}
        disabled={planets.length === 0}
      >
        {planets.map(planet => (
          <option key={planet.id} value={planet.id}>{planet.name}</option>
        ))}
      </select>
    </label>
  );
}
