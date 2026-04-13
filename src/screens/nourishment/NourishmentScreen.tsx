import React from "react";
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { NourishmentStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

const NOURISHMENT_IMAGE = "https://www.figma.com/api/mcp/asset/9394ba49-882e-4e66-adb4-62bdf7813c84";

type Props = NativeStackScreenProps<NourishmentStackParamList, "Nourishment">;

export const NourishmentScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Nourishment" />
        <Text style={styles.subtitle}>Track meals and discover better choices for your day.</Text>

        <Card style={styles.heroCard}>
          <View style={styles.heroTextWrap}>
            <Text style={styles.heroTitle}>Today&apos;s Nourishment Check</Text>
            <Text style={styles.heroDesc}>Complete your schedule to keep your energy balanced.</Text>
          </View>
          <Image source={{ uri: NOURISHMENT_IMAGE }} style={styles.heroImage} />
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Quick Tips</Text>
          <Text style={styles.tipText}>• Start with breakfast within 1 hour after waking up.</Text>
          <Text style={styles.tipText}>• Add fruits and proteins for stable focus.</Text>
          <Text style={styles.tipText}>• Keep hydrated throughout the day.</Text>
        </Card>

        <View style={styles.actionWrap}>
          <Button label="Check" onPress={() => navigation.navigate("MealSchedule")} rightIcon />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  contentContainer: {
    paddingHorizontal: 17,
    paddingTop: 16,
    paddingBottom: 24,
    gap: SPACING.lg,
  },
  subtitle: {
    marginTop: -8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  heroCard: {
    borderRadius: 32,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  heroTextWrap: {
    flex: 1,
  },
  heroTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  heroDesc: {
    marginTop: 6,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.tiny,
    lineHeight: 18,
  },
  heroImage: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  sectionTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "700",
    marginBottom: 8,
  },
  tipText: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 22,
  },
  actionWrap: {
    marginTop: "auto",
  },
});

