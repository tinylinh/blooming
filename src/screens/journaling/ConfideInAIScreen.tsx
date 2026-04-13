import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { JournalingStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<JournalingStackParamList, "ConfideInAI">;

export const ConfideInAIScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Confide in AI" onBack={() => navigation.goBack()} />

        <Card style={styles.infoCard}>
          <Text style={styles.title}>A safe space to open up</Text>
          <Text style={styles.desc}>
            Share what&apos;s on your mind. AI listens without judgment and helps you organize your thoughts.
          </Text>
        </Card>

        <Button label="Continue" rightIcon onPress={() => navigation.navigate("AIChatBox")} />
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
  infoCard: {
    borderRadius: 28,
    borderColor: COLORS.accent,
  },
  title: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.title,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  desc: {
    marginTop: 8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 22,
  },
});

