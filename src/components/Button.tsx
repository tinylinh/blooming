import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, TYPOGRAPHY } from "../theme";

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  rightIcon?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  size?: "default" | "small";
};

export const Button = ({
  label,
  onPress,
  variant = "primary",
  rightIcon = false,
  disabled = false,
  fullWidth = true,
  size = "default",
}: ButtonProps) => {
  const primary = variant === "primary";
  return (
    <Pressable
      style={[
        styles.button,
        size === "small" ? styles.buttonSmall : styles.buttonDefault,
        fullWidth ? styles.buttonFullWidth : styles.buttonAutoWidth,
        primary ? styles.primaryButton : styles.secondaryButton,
        disabled && styles.disabledButton,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <View style={styles.content}>
        <Text
          style={[
            styles.label,
            size === "small" ? styles.smallLabel : styles.defaultLabel,
            primary ? styles.primaryLabel : styles.secondaryLabel,
          ]}
        >
          {label}
        </Text>
        {rightIcon ? (
          <Ionicons
            name="arrow-forward"
            size={20}
            color={primary ? COLORS.white : COLORS.primary}
            style={styles.icon}
          />
        ) : null}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 1000,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDefault: {
    height: 56,
    paddingHorizontal: 24,
  },
  buttonSmall: {
    height: 36,
    paddingHorizontal: 14,
  },
  buttonFullWidth: {
    width: "100%",
  },
  buttonAutoWidth: {
    minWidth: 96,
    alignSelf: "flex-start",
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  secondaryButton: {
    backgroundColor: COLORS.white,
  },
  disabledButton: {
    opacity: 0.55,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  label: {
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  defaultLabel: {
    fontSize: TYPOGRAPHY.bodyLg,
  },
  smallLabel: {
    fontSize: TYPOGRAPHY.caption,
  },
  primaryLabel: {
    color: COLORS.white,
  },
  secondaryLabel: {
    color: COLORS.primary,
  },
  icon: {
    marginTop: 1,
  },
});
