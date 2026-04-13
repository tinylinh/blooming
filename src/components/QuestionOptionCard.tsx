import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, TYPOGRAPHY } from "../theme";

type QuestionOptionCardProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export const QuestionOptionCard = ({ label, selected, onPress }: QuestionOptionCardProps) => {
  return (
    <Pressable style={[styles.card, selected && styles.cardSelected]} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.indicator, selected && styles.indicatorSelected]}>
        {selected ? <Ionicons name="checkmark" size={14} color={COLORS.white} /> : null}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "100%",
    minHeight: 64,
    borderRadius: 24,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accentSoft,
  },
  label: {
    fontSize: TYPOGRAPHY.body,
    color: COLORS.textDark,
    fontWeight: "700",
    letterSpacing: -0.1,
    flex: 1,
    paddingRight: 12,
  },
  indicator: {
    width: 24,
    height: 24,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: COLORS.chip,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
  },
  indicatorSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent,
  },
});

