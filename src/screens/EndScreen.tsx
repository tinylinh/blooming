import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "../components/Button";
import { RootStackParamList } from "../navigation/types";
import { COLORS, TYPOGRAPHY } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "End">;

export const EndScreen = ({ navigation }: Props) => {
  const handleBackHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: "Home" }],
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <Ionicons name="checkmark" size={52} color={COLORS.white} />
        </View>
        <Text style={styles.title}>Great job!</Text>
        <Text style={styles.subtitle}>You&apos;ve completed today&apos;s check-in. Keep taking care of yourself.</Text>

        <View style={styles.actionWrap}>
          <Button label="Back To Home" onPress={handleBackHome} rightIcon />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  badge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    marginTop: 24,
    fontSize: TYPOGRAPHY.headingLg,
    fontWeight: "800",
    color: COLORS.textDark,
    letterSpacing: -0.3,
  },
  subtitle: {
    marginTop: 12,
    maxWidth: 300,
    fontSize: TYPOGRAPHY.body,
    lineHeight: 24,
    textAlign: "center",
    color: COLORS.textBody,
  },
  actionWrap: {
    marginTop: 36,
    width: "100%",
  },
});

