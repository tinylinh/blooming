import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { AIScheduleStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<AIScheduleStackParamList, "FaveServices">;

export const FaveServicesScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Favourite Services" onBack={() => navigation.goBack()} />

        <Card style={styles.card}>
          <Text style={styles.title}>Saved Services</Text>
          <Text style={styles.item}>• General Consultation</Text>
          <Text style={styles.item}>• Sleep Assessment</Text>
          <Text style={styles.item}>• Follow-up Visit</Text>
        </Card>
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
    gap: SPACING.md,
  },
  card: {
    borderRadius: 24,
  },
  title: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
    marginBottom: 8,
  },
  item: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 22,
  },
});

