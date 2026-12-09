import {expect, test} from "vitest";
import {shipDataset} from "@/classic-elite/ships.ts";

test("reads the Cobra Mk.3 data from ships.json", () => {
  const cobra = shipDataset.ships.find(ship => ship.name === "Cobra Mk.3");

  expect(cobra).toMatchObject({
    name: "Cobra Mk.3",
    era: "classic_1984",
    role: "multi_role",
    price_cr: 100000,
    min_tech_level: 6,
    max_fuel_ly: 7,
    max_cargo_tc: 20,
    max_flight_speed: 350,
    thrust: 32,
    max_energy: 256,
    energy_recharge_rate: 4,
    laser_mounts: ["front", "aft", "port", "starboard"],
    max_laser_slots: 4,
    max_missiles: 4,
    dimensions_m: {width: 65, height: 16, length: 65}
  });
});
