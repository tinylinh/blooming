import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { AIScheduleStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<AIScheduleStackParamList, "AISchedule">;

export const AIScheduleScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="AI Schedule" onBack={() => navigation.goBack()} />

        <Card style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>AI Scheduling</Text>
          <Text style={styles.sectionDesc}>
            Let AI help gather your needs and recommend suitable appointment slots.
          </Text>
          <View style={styles.sectionAction}>
            <Button label="Start" rightIcon onPress={() => navigation.navigate("AIChatBox")} />
          </View>
        </Card>

        <Card style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Doctor&apos;s Information</Text>
          <Text style={styles.sectionDesc}>
            View doctor profile and saved services before booking.
          </Text>
          <View style={styles.sectionAction}>
            <Button label="Doctor’s Information" onPress={() => navigation.navigate("DoctorInfo")} />
          </View>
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
  sectionCard: {
    borderRadius: 28,
  },
  sectionTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  sectionDesc: {
    marginTop: 8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 21,
  },
  sectionAction: {
    marginTop: SPACING.md,
  },
});

