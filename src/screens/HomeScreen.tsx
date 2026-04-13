import React from "react";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Button } from "../components/Button";
import { TagOption } from "../components/TagOption";
import { RootStackParamList } from "../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../theme";

const HOME_HERO_IMAGE = "https://www.figma.com/api/mcp/asset/6080d04c-cf97-4454-a254-48a2f345ec5d";
const PROFILE_IMAGE = "https://www.figma.com/api/mcp/asset/238518ac-8ffa-4099-9be1-22e365f21b25";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export const HomeScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greetingSmall}>Hi Saad Shaikh!!</Text>
            <Text style={styles.greetingMain}>Good Morning</Text>
          </View>
          <Pressable onPress={() => navigation.navigate("Profile")}>
            <Image source={{ uri: PROFILE_IMAGE }} style={styles.profileImage} />
          </Pressable>
        </View>

        <View style={styles.heroSection}>
          <View style={styles.heroTextWrap}>
            <Text style={styles.heroTitle}>Check-in with yourself today</Text>
            <Text style={styles.heroSubtitle}>Check your new level to see how far you have come!</Text>
          </View>
          <Image source={{ uri: HOME_HERO_IMAGE }} style={styles.heroImage} resizeMode="cover" />
        </View>

        <Button label="Start Check-in" onPress={() => navigation.navigate("CheckIn")} rightIcon />

        <View style={styles.tagsRow}>
          <TagOption label="Well-being" selected />
          <TagOption
            label="Nourishment"
            onPress={() => navigation.navigate("NourishmentStack", { screen: "Nourishment" })}
          />
          <TagOption label="Rest" onPress={() => navigation.navigate("RestStack", { screen: "Rest" })} />
          <TagOption label="Calm" />
        </View>

        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Your Daily Summary</Text>
          <Text style={styles.summaryText}>3 questions ready for today. Quick and simple.</Text>
          <View style={styles.summaryBadge}>
            <Text style={styles.summaryBadgeText}>~ 1 minute</Text>
          </View>
        </View>

        <View style={styles.journalingEntryWrap}>
          <Button
            label="Open Journaling"
            onPress={() => navigation.navigate("JournalingStack", { screen: "Journaling" })}
            rightIcon
          />
        </View>

        <View style={styles.aiScheduleEntryWrap}>
          <Button
            label="Open AI Schedule"
            onPress={() => navigation.navigate("AIScheduleStack", { screen: "AISchedule" })}
            rightIcon
          />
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
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 32,
    gap: SPACING.lg,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  greetingSmall: {
    fontSize: 10,
    fontWeight: "600",
    color: COLORS.textMuted,
    letterSpacing: 0.2,
  },
  greetingMain: {
    marginTop: 4,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: "700",
    color: "#424242",
    letterSpacing: 0.2,
  },
  profileImage: {
    width: 39,
    height: 39,
    borderRadius: 19.5,
  },
  heroSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.background,
  },
  heroTextWrap: {
    flex: 1,
    paddingRight: 12,
  },
  heroTitle: {
    fontSize: TYPOGRAPHY.headingMd,
    fontWeight: "700",
    color: "#2D2D2D",
    lineHeight: 34,
    letterSpacing: 0.2,
  },
  heroSubtitle: {
    marginTop: 8,
    fontSize: TYPOGRAPHY.tiny,
    lineHeight: 18,
    color: "#606060",
    letterSpacing: 0.2,
  },
  heroImage: {
    width: 160,
    height: 160,
    borderRadius: 12,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
  },
  summaryTitle: {
    color: "#003F5F",
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "700",
  },
  summaryText: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  summaryBadge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.accentSoft,
    borderRadius: 99,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  summaryBadgeText: {
    color: COLORS.accent,
    fontSize: TYPOGRAPHY.tiny,
    fontWeight: "700",
  },
  journalingEntryWrap: {
    marginTop: 4,
  },
  aiScheduleEntryWrap: {
    marginTop: -8,
  },
});
