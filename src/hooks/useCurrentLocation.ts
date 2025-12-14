// File: src/hooks/useCurrentLocation.ts
import { useEffect, useState } from "react";
import * as Location from "expo-location";

export function useCurrentLocation() {
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setError("Location permission was not granted.");
        setLoading(false);
        return;
      }

      try {
        const pos = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });

        setLatitude(pos.coords.latitude);
        setLongitude(pos.coords.longitude);
      } catch (err: any) {
        setError(err.message ?? "Failed to read GPS.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { latitude, longitude, loading, error };
}
