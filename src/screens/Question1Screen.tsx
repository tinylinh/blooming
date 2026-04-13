import React, { useMemo, useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../components/Header";
import { ProgressBar } from "../components/ProgressBar";
import { QuestionOptionCard } from "../components/QuestionOptionCard";
import { Button } from "../components/Button";
import { RootStackParamList } from "../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Question1">;

const OPTIONS = ["Under 18", "18 - 24", "25 - 34", "35 - 44", "45+"];

export const Question1Screen = ({ navigation }: Props) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const canContinue = useMemo(() => Boolean(selectedOption), [selectedOption]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header title="Assessment" progressText="1 of 24" onBack={() => navigation.goBack()} />
        <View style={styles.progressWrap}>
          <ProgressBar total={24} current={1} />
        </View>

        <Text style={styles.question}>How old are you?</Text>

        <View style={styles.optionsGroup}>
          {OPTIONS.map((option) => (
            <QuestionOptionCard
              key={option}
              label={option}
              selected={selectedOption === option}
              onPress={() => setSelectedOption(option)}
            />
          ))}
        </View>

        <View style={styles.bottomActions}>
          <Button label="Prefer to skip, thanks" variant="secondary" onPress={() => navigation.navigate("Question2")} />
          <Button
            label="Continue"
            rightIcon
            onPress={() => navigation.navigate("Question2")}
            disabled={!canContinue}
          />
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
    paddingHorizontal: 17,
    paddingTop: 16,
  },
  progressWrap: {
    marginTop: SPACING.md,
  },
  question: {
    marginTop: 30,
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.headingLg,
    fontWeight: "800",
    lineHeight: 38,
    letterSpacing: -0.3,
    textAlign: "center",
  },
  optionsGroup: {
    marginTop: SPACING.xl,
    gap: SPACING.sm,
  },
  bottomActions: {
    marginTop: "auto",
    gap: SPACING.md,
    paddingBottom: 20,
  },
});

