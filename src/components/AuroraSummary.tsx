// File: src/components/AuroraSummary.tsx
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import type { AuroraChance } from "../types/auroraTypes";

interface Props {
  aurora: AuroraChance;
  latitude: number;
  longitude: number;
}

export default function AuroraSummary({ aurora, latitude, longitude }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Aurora Chance</Text>

      <Text style={styles.coords}>
        Location: {latitude.toFixed(2)}°, {longitude.toFixed(2)}°
      </Text>

      <Text style={styles.kpText}>
        Max Kp (next hours): {aurora.kp.toFixed(1)}
      </Text>
      <Text style={styles.label}>{aurora.label}</Text>

      <View style={styles.barBg}>
        <View
          style={[
            styles.barFill,
            { width: `${Math.min(100, aurora.chancePercent)}%` },
          ]}
        />
      </View>

      <Text style={styles.explanation}>{aurora.explanation}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 16,
    borderColor: "#1f2937",
    borderWidth: 1,
    gap: 8,
  },
  title: { fontSize: 22, fontWeight: "700", color: "white" },
  coords: { fontSize: 14, color: "#9ca3af" },
  kpText: { fontSize: 16, color: "white" },
  label: { fontSize: 18, fontWeight: "600", color: "#a5b4fc" },
  barBg: {
    backgroundColor: "#27272a",
    height: 8,
    borderRadius: 999,
    overflow: "hidden",
  },
  barFill: {
    backgroundColor: "#22c55e",
    height: "100%",
  },
  explanation: {
    fontSize: 14,
    color: "#d1d5db",
  },
});
