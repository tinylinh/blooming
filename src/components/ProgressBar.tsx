import React from "react";
import { StyleSheet, View } from "react-native";
import { COLORS } from "../theme";

type ProgressBarProps = {
  total: number;
  current: number;
};

export const ProgressBar = ({ total, current }: ProgressBarProps) => {
  return (
    <View style={styles.container}>
      {Array.from({ length: total }).map((_, index) => (
        <View key={`segment-${index}`} style={[styles.segment, index < current ? styles.activeSegment : styles.inactiveSegment]} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    width: "100%",
    height: 6,
    borderRadius: 999,
    overflow: "hidden",
    gap: 6,
  },
  segment: {
    flex: 1,
    borderRadius: 999,
  },
  activeSegment: {
    backgroundColor: COLORS.accent,
  },
  inactiveSegment: {
    backgroundColor: COLORS.chip,
  },
});

