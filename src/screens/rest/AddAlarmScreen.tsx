import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { RestStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<RestStackParamList, "AddAlarm">;

export const AddAlarmScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Add Alarm" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Customize your sleep alarm settings.</Text>

        <Card style={styles.settingCard}>
          <View style={styles.settingHeader}>
            <View>
              <Text style={styles.settingTitle}>Sleep Tracker</Text>
              <Text style={styles.settingText}>Set sleep target and bedtime duration.</Text>
            </View>
            <Button
              label="Edit"
              size="small"
              fullWidth={false}
              variant="secondary"
              onPress={() => navigation.navigate("SleepTracker")}
            />
          </View>
        </Card>

        <Card style={styles.settingCard}>
          <View style={styles.settingHeader}>
            <View>
              <Text style={styles.settingTitle}>Sound</Text>
              <Text style={styles.settingText}>Choose your wake-up or sleep sound.</Text>
            </View>
            <Button
              label="Sound"
              size="small"
              fullWidth={false}
              variant="secondary"
              onPress={() => navigation.navigate("Sound")}
            />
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
    paddingBottom: 32,
    gap: SPACING.md,
  },
  subtitle: {
    marginTop: -8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  settingCard: {
    borderRadius: 24,
  },
  settingHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: SPACING.md,
  },
  settingTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "700",
  },
  settingText: {
    marginTop: 6,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
    maxWidth: 210,
  },
});

