import {Seed} from "@/features/galaxy/model/seed.ts";

export function formattedSeed(seed : Seed) : string {
  return `0x${formatSeedWord(seed.w0)},0x${formatSeedWord(seed.w1)},0x${formatSeedWord(seed.w2)}`;
}

export function formatAsHex(value: number): string {
  return `0x${value.toString(16).toUpperCase()}`;
}

function formatSeedWord(value: number): string {
  return formatAsHex(value).slice(2).padStart(4, "0");
}
