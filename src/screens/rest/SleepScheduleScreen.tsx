import React from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { RestStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<RestStackParamList, "SleepSchedule">;

export const SleepScheduleScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Sleep Schedule" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Configure bedtime and wake-up alarms.</Text>

        <Card style={styles.scheduleCard}>
          <Text style={styles.cardTitle}>Default Schedule</Text>
          <View style={styles.timeRow}>
            <View>
              <Text style={styles.label}>Sleep</Text>
              <Text style={styles.time}>23:00</Text>
            </View>
            <View>
              <Text style={styles.label}>Wake</Text>
              <Text style={styles.time}>06:30</Text>
            </View>
          </View>
        </Card>

        <Pressable style={styles.plusButton} onPress={() => navigation.navigate("AddAlarm")}>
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
  scheduleCard: {
    borderRadius: 28,
    gap: SPACING.md,
  },
  cardTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
  },
  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.tiny,
  },
  time: {
    marginTop: 2,
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.title,
    fontWeight: "700",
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

