// File: src/types/auroraTypes.ts
export type ChanceLabel = "Very low" | "Low" | "Moderate" | "High" | "Extreme";

export interface AuroraChance {
  kp: number;
  chancePercent: number;
  label: ChanceLabel;
  explanation: string;
}

export interface KpForecastRow extends Array<string | null> {
  0: string;
  1: string;
  2: string | null;
  3: string | null;
}

export type KpForecastResponse = KpForecastRow[];
