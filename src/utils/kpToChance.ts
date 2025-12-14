// File: src/utils/kpToChance.ts
import type { AuroraChance } from "../types/auroraTypes";

export function kpToChance(kp: number, latitude: number): AuroraChance {
  const absLat = Math.abs(latitude);
  let band: "high" | "mid" | "low";

  if (absLat >= 66) band = "high";
  else if (absLat >= 55) band = "mid";
  else band = "low";

  let chancePercent = 0;

  const clamp = (x: number) => Math.max(0, Math.min(100, x));

  if (band === "high") chancePercent = clamp((kp - 1) * 15);
  else if (band === "mid") chancePercent = clamp((kp - 3) * 20);
  else chancePercent = clamp((kp - 5) * 25);

  let label: AuroraChance["label"] = "Very low";
  if (chancePercent >= 85) label = "Extreme";
  else if (chancePercent >= 60) label = "High";
  else if (chancePercent >= 30) label = "Moderate";
  else if (chancePercent >= 10) label = "Low";

  return {
    kp,
    chancePercent,
    label,
    explanation: `At latitude ~${absLat.toFixed(
      1
    )}°, a Kp of ${kp.toFixed(1)} gives ~${chancePercent.toFixed(
      0
    )}% chance to see auroras.`,
  };
}
