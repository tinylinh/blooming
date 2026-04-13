import React, { useMemo, useState } from "react";
import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../components/Header";
import { ProgressBar } from "../components/ProgressBar";
import { TagOption } from "../components/TagOption";
import { Button } from "../components/Button";
import { RootStackParamList } from "../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../theme";

type Props = NativeStackScreenProps<RootStackParamList, "Question3">;

const HEART_IMAGE = "https://www.figma.com/api/mcp/asset/1727033a-fb96-4a32-ac70-b78db19b2fa3";
const TAGS = ["Introvert", "Afraid of people", "Neuroticism", "Sensitive", "Easy feel sad", "Pessimistic"];

export const Question3Screen = ({ navigation }: Props) => {
  const [selected, setSelected] = useState<string[]>(["Introvert", "Sensitive"]);

  const toggleTag = (tag: string) => {
    setSelected((prev) => {
      if (prev.includes(tag)) {
        return prev.filter((item) => item !== tag);
      }
      return [...prev, tag];
    });
  };

  const summaryTags = useMemo(() => selected.slice(0, 2), [selected]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header title="Assessment" progressText="16 of 24" onBack={() => navigation.goBack()} />
        <View style={styles.progressWrap}>
          <ProgressBar total={24} current={16} />
        </View>

        <Text style={styles.question}>How would you describe yourself?</Text>

        <View style={styles.illustrationWrap}>
          <Image source={{ uri: HEART_IMAGE }} style={styles.illustration} resizeMode="contain" />
        </View>

        <View style={styles.tagsCard}>
          <View style={styles.tagsWrap}>
            {TAGS.map((tag) => (
              <TagOption key={tag} label={tag} selected={selected.includes(tag)} onPress={() => toggleTag(tag)} />
            ))}
          </View>
          <Text style={styles.counterText}>{selected.length}/10</Text>
        </View>

        <View style={styles.commonRow}>
          <Text style={styles.commonTitle}>Most Common:</Text>
          <View style={styles.commonTags}>
            {summaryTags.map((tag) => (
              <TagOption key={tag} label={tag.toLowerCase()} selected />
            ))}
          </View>
        </View>

        <View style={styles.bottomActions}>
          <Button label="Continue" rightIcon onPress={() => navigation.navigate("End")} />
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
    marginTop: 26,
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.headingLg,
    fontWeight: "800",
    lineHeight: 38,
    letterSpacing: -0.3,
    textAlign: "center",
  },
  illustrationWrap: {
    alignItems: "center",
    marginTop: 18,
  },
  illustration: {
    width: 343,
    height: 182,
  },
  tagsCard: {
    marginTop: 14,
    borderRadius: 40,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.accent,
    padding: 16,
    gap: SPACING.md,
    shadowColor: "#9BB06840",
    shadowOpacity: 0.24,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
    elevation: 1,
  },
  tagsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  counterText: {
    alignSelf: "flex-end",
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.tiny,
    fontWeight: "800",
    letterSpacing: 1.2,
    textTransform: "uppercase",
  },
  commonRow: {
    marginTop: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  commonTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: "600",
    letterSpacing: -0.2,
  },
  commonTags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  bottomActions: {
    marginTop: "auto",
    paddingBottom: 20,
  },
});

