import React, { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { TagOption } from "../../components/TagOption";
import { Button } from "../../components/Button";
import { RestStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<RestStackParamList, "SleepTracker">;

const TARGETS = ["6h", "7h", "8h", "9h"];

export const SleepTrackerScreen = ({ navigation }: Props) => {
  const [target, setTarget] = useState("8h");

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Sleep Tracker" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Choose your nightly sleep target.</Text>

        <Card style={styles.trackerCard}>
          <Text style={styles.cardTitle}>Target Duration</Text>
          <View style={styles.tagsRow}>
            {TARGETS.map((item) => (
              <TagOption key={item} label={item} selected={target === item} onPress={() => setTarget(item)} />
            ))}
          </View>
        </Card>

        <View style={styles.actionWrap}>
          <Button label="Save" rightIcon onPress={() => navigation.goBack()} />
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
    paddingBottom: 32,
    gap: SPACING.lg,
  },
  subtitle: {
    marginTop: -8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  trackerCard: {
    borderRadius: 24,
    gap: SPACING.md,
  },
  cardTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "700",
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  actionWrap: {
    marginTop: "auto",
  },
});

