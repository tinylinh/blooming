import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { JournalingStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<JournalingStackParamList, "Journaling">;

export const JournalingScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Journaling" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Reflect on your day and express your feelings safely.</Text>

        <Card style={styles.heroCard}>
          <Text style={styles.heroTitle}>How are you feeling today?</Text>
          <Text style={styles.heroText}>
            Write a quick entry or talk privately with AI to sort your thoughts.
          </Text>
        </Card>

        <View style={styles.buttonGroup}>
          <Button label="Journaling" variant="secondary" onPress={() => {}} />
          <Button label="Confide in AI" rightIcon onPress={() => navigation.navigate("ConfideInAI")} />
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
    borderRadius: 28,
    borderColor: COLORS.primarySoft,
  },
  heroTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  heroText: {
    marginTop: 8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  buttonGroup: {
    marginTop: "auto",
    gap: SPACING.md,
  },
});

