import React from "react";
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { TagOption } from "../../components/TagOption";
import { Button } from "../../components/Button";
import { NourishmentStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

const CAKE_IMAGE = "https://www.figma.com/api/mcp/asset/25e4a012-81a0-409f-b38d-532a55df3e2b";

type Props = NativeStackScreenProps<NourishmentStackParamList, "CakeDetails">;

export const CakeDetailsScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Cake Details" onBack={() => navigation.goBack()} />

        <Card style={styles.heroCard}>
          <Image source={{ uri: CAKE_IMAGE }} style={styles.heroImage} resizeMode="cover" />
          <View style={styles.heroInfo}>
            <Text style={styles.name}>Banana Sandwich</Text>
            <Text style={styles.meta}>320 kcal • 15 min prep</Text>
            <View style={styles.tagRow}>
              <TagOption label="Breakfast" selected />
              <TagOption label="Low Sugar" selected />
            </View>
          </View>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <Text style={styles.detailText}>• Whole grain bread{"\n"}• Banana{"\n"}• Greek yogurt{"\n"}• Cinnamon</Text>
        </Card>

        <Card>
          <Text style={styles.sectionTitle}>How it helps</Text>
          <Text style={styles.detailText}>
            Supports a calm energy release, keeps you full longer, and helps avoid sugar spikes in the morning.
          </Text>
        </Card>

        <Button label="Done" rightIcon onPress={() => navigation.navigate("Nourishment")} />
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
  heroCard: {
    borderRadius: 28,
    flexDirection: "row",
    gap: SPACING.md,
    alignItems: "center",
  },
  heroImage: {
    width: 88,
    height: 88,
    borderRadius: 16,
    backgroundColor: COLORS.chip,
  },
  heroInfo: {
    flex: 1,
    gap: 6,
  },
  name: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  meta: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.tiny,
  },
  tagRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
    marginTop: 4,
  },
  sectionTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "700",
    marginBottom: 8,
  },
  detailText: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 21,
  },
});

