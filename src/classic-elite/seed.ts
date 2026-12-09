export type Seed = Readonly<{
  w0: number;
  w1: number;
  w2: number;
}>;

export function normalizeSeedValue(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }

  return Math.min(0xFFFF, Math.max(0, Math.floor(value)));
}

export function createSeed(w0: number, w1: number, w2: number): Seed {
  return {
    w0: normalizeSeedValue(w0),
    w1: normalizeSeedValue(w1),
    w2: normalizeSeedValue(w2)
  };
}

function rotateLeft(n: number): number {
  const temp = n & 128;
  return (2 * (n & 127)) + (temp >> 7);
}

function twist(n: number): number {
  return ((256 * rotateLeft(n >> 8)) + rotateLeft(n & 255))
}

// returns next galaxy's seed, 8 twists return to 1st galaxy
export function nextSeed(seed: Seed): Seed {
  return createSeed(
    twist(seed.w0),
    twist(seed.w1),
    twist(seed.w2)
  );
}

export function classicSeed(): Seed {
  return createSeed(0x5A4A, 0x0248, 0xB753);
}

export function tweakSeed(seed: Seed): Seed {
  const temp = (seed.w0 + seed.w1 + seed.w2) & 0xFFFF;
  return createSeed(seed.w1, seed.w2, temp);
}
