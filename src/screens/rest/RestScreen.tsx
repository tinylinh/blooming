import React from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { RestStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<RestStackParamList, "Rest">;

export const RestScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Rest" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Build your bedtime habits and sleep routines.</Text>

        <Card style={styles.highlightCard}>
          <Text style={styles.cardTitle}>Tonight&apos;s Plan</Text>
          <Text style={styles.cardText}>No schedule yet. Add your sleep routine to stay consistent.</Text>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Sleep quality</Text>
          <Text style={styles.cardText}>Track bedtime, wake time, and your preferred sound profile.</Text>
        </Card>

        <Pressable style={styles.plusButton} onPress={() => navigation.navigate("SleepSchedule")}>
          <Ionicons name="add" size={28} color={COLORS.white} />
        </Pressable>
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
    paddingBottom: 32,
    gap: SPACING.lg,
  },
  subtitle: {
    marginTop: -8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  highlightCard: {
    borderRadius: 32,
    borderColor: COLORS.primarySoft,
  },
  cardTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  sectionTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "700",
    marginBottom: 6,
  },
  cardText: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  plusButton: {
    alignSelf: "center",
    width: 64,
    height: 64,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    marginTop: SPACING.sm,
  },
});

