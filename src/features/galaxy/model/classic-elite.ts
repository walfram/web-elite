import {Seed, tweakSeed} from "@/features/galaxy/model/seed.ts";

// generation code adapted from https://github.com/richcarl/txtelite/blob/master/txtelite.c

export type Position = {
  readonly x: number;
  readonly y: number;
};

export type Economy = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type Government = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
export type SpeciesKind = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type Species = Readonly<{
  humanColony: boolean;
  species: SpeciesKind;
}>;

const economies = [
    "Rich_Ind",
    "Average_Ind",
    "Poor_Ind",
    "Mainly_Ind",
    "Mainly_Agr",
    "Rich_Agr",
    "Average_Agr",
    "Poor_Agr"
] as const;

export function economyOf(type: Economy): string {
  return economies[type] ?? "Unknown";
}

const governments = [
    "Anarchy",
    "Feudal",
    "Multi_gov",
    "Dictatorship",
    "Communist",
    "Confederacy",
    "Democracy",
    "Corporate_State"
] as const;

export function governmentOf(type: Government): string {
  return governments[type] ?? "Unknown";
}

export function speciesOf(type: Species): string {
  if (type.humanColony)
    return "Human colonies";

  const species = [
    "Rodents",
    "Frogs",
    "Lizards",
    "Lobsters",
    "Birds",
    "Humanoids",
    "Felines",
    "Insects"
  ] as const;

  return species[type.species] ?? "Unknown";
}

export type Planet = Readonly<{
  id: string;
  name: string;
  position: Readonly<Position>;
  radius: number;
  government: Government;
  economy: Economy;
  techLevel: number;
  population: number;
  productivity: number;
  species: Species;
}>;

function toCode<T extends number>(value: number, _fallback: T): T {
  if (!Number.isFinite(value)) {
    return _fallback;
  }

  return Math.min(7, Math.max(0, Math.trunc(value))) as T;
}

function speciesType(seed: Seed, position : Position): Species {
  // const a = seed.w1 & 0xFF;
  // const b = seed.w1 >> 8;
  const c = seed.w2 & 0xFF;
  const d = seed.w2 >> 8;

  const humanColony = !(c & 0x80);
  const speciesAdj3 = (position.x ^ position.y) & 7;
  const species = (speciesAdj3 + (d & 3)) & 7;

  return {
    humanColony : humanColony,
    species : toCode(species, 0 as SpeciesKind)
  }
}

const pairs = "..LEXEGEZACEBISOUSESARMAINDIREA.ERATENBERALAVETIEDORQUANTEISRION";

export function galaxy(seed: Seed): readonly Planet[] {
  const planets: Planet[] = [];

  for (let i = 0; i < 256; i++) {
    const longNameFlag = (seed.w0 & 64) > 0;
    const position: Position = {
      x: seed.w1 >> 8,
      y: seed.w0 >> 8
    }

    const government = toCode((seed.w1 >> 3) & 7, 0 as Government);

    let economy = toCode((seed.w0 >> 8) & 7, 0 as Economy);

    if (government <= 1)
      economy = toCode(economy | 2, 0 as Economy);

    let techLevel = ((seed.w1 >> 8) & 3) + (economy ^ 7);
    techLevel += government >> 1;

    if ((government & 1) === 1)
      techLevel += 1;

    let population = 4 * techLevel + economy;
    population += government + 1;

    let productivity = ((economy ^ 7) + 3) * (government + 4);
    productivity *= population * 8;

    const radius = 256 * (((seed.w2 >> 8) & 15) + 11) + position.x;
    const species = speciesType(seed, position);

    const pair1 = 2 * ((seed.w2 >> 8) & 31);
    seed = tweakSeed(seed);

    const pair2 = 2 * ((seed.w2 >> 8) & 31);
    seed = tweakSeed(seed);

    const pair3 = 2 * ((seed.w2 >> 8) & 31);
    seed = tweakSeed(seed);

    const pair4 = 2 * ((seed.w2 >> 8) & 31);
    seed = tweakSeed(seed);

    const name: string[] = [];
    name.push(pairs[pair1], pairs[pair1 + 1], pairs[pair2], pairs[pair2 + 1], pairs[pair3], pairs[pair3 + 1]);
    if (longNameFlag) {
      name.push(pairs[pair4], pairs[pair4 + 1]);
    }

    planets[i] = {
      id: i.toString(),
      name: name.filter(e => e !== ".").join(""),
      position,
      radius,
      government,
      economy,
      techLevel,
      population,
      productivity,
      species
    };
  }

  return planets;
}
