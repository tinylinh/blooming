import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, TYPOGRAPHY } from "../theme";

type HeaderProps = {
  title: string;
  progressText?: string;
  onBack?: () => void;
};

export const Header = ({ title, progressText, onBack }: HeaderProps) => {
  return (
    <View style={styles.container}>
      <Pressable style={[styles.backButton, !onBack && styles.backButtonHidden]} onPress={onBack} disabled={!onBack}>
        <Ionicons name="chevron-back" size={22} color={COLORS.textDark} />
      </Pressable>
      <Text style={styles.title}>{title}</Text>
      {progressText ? (
        <View style={styles.progressTag}>
          <Text style={styles.progressText}>{progressText}</Text>
        </View>
      ) : (
        <View style={styles.progressPlaceholder} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 50,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    width: "100%",
  },
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 1234,
    borderWidth: 1,
    borderColor: COLORS.textDark,
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonHidden: {
    opacity: 0,
  },
  title: {
    flex: 1,
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.title,
    fontWeight: "800",
    letterSpacing: -0.3,
  },
  progressTag: {
    height: 28,
    borderRadius: 32,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: COLORS.chip,
    alignItems: "center",
    justifyContent: "center",
  },
  progressText: {
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: "700",
    letterSpacing: -0.1,
  },
  progressPlaceholder: {
    width: 60,
  },
});

