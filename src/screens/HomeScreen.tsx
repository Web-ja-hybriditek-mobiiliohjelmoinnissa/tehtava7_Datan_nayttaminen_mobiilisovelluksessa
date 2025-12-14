// File: src/screens/HomeScreen.tsx
import React from "react";
import { View, Text, StyleSheet, ActivityIndicator, ScrollView } from "react-native";
import { useCurrentLocation } from "../hooks/useCurrentLocation";
import { useAuroraChance } from "../hooks/useAuroraChance";
import AuroraSummary from "../components/AuroraSummary";

export default function HomeScreen() {
  const loc = useCurrentLocation();
  const aurora = useAuroraChance(loc.latitude);

  const loading = loc.loading || aurora.loading;
  const error = loc.error || aurora.error;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>AuroraChance</Text>
      <Text style={styles.subtitle}>
        Simple aurora chance for the next 12 hours based on your latitude + NOAA forecast
      </Text>

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#a5b4fc" />
          <Text style={styles.info}>Loading data…</Text>
        </View>
      )}

      {!loading && error && (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
        </View>
      )}

      {!loading &&
        !error &&
        loc.latitude != null &&
        loc.longitude != null &&
        aurora.aurora && (
          <AuroraSummary
            aurora={aurora.aurora}
            latitude={loc.latitude}
            longitude={loc.longitude}
          />
        )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "white",
  },
  subtitle: {
    fontSize: 14,
    color: "#9ca3af",
    marginBottom: 16,
    textAlign: "center",
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    padding: 20,
  },
  info: {
    color: "#d1d5db"
  },
  error: {
    color: "#ef4444",
    fontSize: 16
  },
});
