import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { COLORS, TYPOGRAPHY } from "../theme";

type TagOptionProps = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export const TagOption = ({ label, selected = false, onPress }: TagOptionProps) => {
  return (
    <Pressable style={[styles.tag, selected ? styles.selectedTag : styles.defaultTag]} onPress={onPress}>
      <Text style={[styles.tagLabel, selected ? styles.selectedLabel : styles.defaultLabel]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  tag: {
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 32,
    borderWidth: 1,
  },
  defaultTag: {
    backgroundColor: COLORS.white,
    borderColor: COLORS.border,
  },
  selectedTag: {
    backgroundColor: COLORS.accentSoft,
    borderColor: COLORS.accent,
  },
  tagLabel: {
    fontSize: TYPOGRAPHY.caption,
    fontWeight: "700",
    letterSpacing: -0.1,
  },
  defaultLabel: {
    color: COLORS.textBody,
  },
  selectedLabel: {
    color: COLORS.accent,
  },
});

