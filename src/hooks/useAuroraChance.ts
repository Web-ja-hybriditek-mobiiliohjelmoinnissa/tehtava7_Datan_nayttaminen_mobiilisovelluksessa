// File: src/hooks/useAuroraChance.ts

import { useMemo } from "react";
import { useFetch } from "@local/use-fetch";
import { kpToChance } from "../utils/kpToChance";
import type { AuroraChance, KpForecastResponse } from "../types/auroraTypes";

const KP_URL =
  "https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json";

export function useAuroraChance(latitude: number | null) {
  const { data, loading, error } =
    useFetch<KpForecastResponse | null>(KP_URL);

  const aurora: AuroraChance | null = useMemo(() => {
    if (!latitude || !data || !Array.isArray(data) || data.length < 2) {
      return null;
    }

    const rows = data.slice(1);

    const nowMs = Date.now();
    const horizonMs = nowMs + 12 * 60 * 60 * 1000;

    const kpValues: number[] = [];

    for (const row of rows) {
      if (!Array.isArray(row) || row.length < 2) continue;

      const timeStr = String(row[0]);
      const kpStr = String(row[1]);

      const timeMs = Date.parse(
        timeStr.endsWith("Z") ? timeStr : `${timeStr}Z`
      );
      if (Number.isNaN(timeMs)) continue;

      if (timeMs < nowMs || timeMs > horizonMs) continue;

      const kp = Number(kpStr);
      if (!Number.isFinite(kp)) continue;

      kpValues.push(kp);
    }

    if (kpValues.length === 0) {
      return null;
    }

    const maxKp = Math.max(...kpValues);
    return kpToChance(maxKp, latitude);
  }, [data, latitude]);

  return {
    aurora,
    loading,
    error: error ? String(error) : null,
  } as const;
}
