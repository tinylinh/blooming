import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { TagOption } from "../../components/TagOption";
import { NourishmentStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<NourishmentStackParamList, "Breakfast">;

export const BreakfastScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Breakfast" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Pick a category for your morning meal.</Text>

        <View style={styles.tagsRow}>
          <TagOption label="Cake" selected onPress={() => navigation.navigate("CakeCategory")} />
          <TagOption label="Fruit" />
          <TagOption label="Smoothie" />
          <TagOption label="Cereal" />
        </View>

        <Card style={styles.categoryCard}>
          <Text style={styles.cardTitle}>Cake</Text>
          <Text style={styles.cardText}>Browse nourishing cake options crafted for breakfast.</Text>
          <View style={styles.cardButtonWrap}>
            <Button label="Select Cake" onPress={() => navigation.navigate("CakeCategory")} rightIcon />
          </View>
        </Card>

        <Card style={styles.recommendCard}>
          <View style={styles.recommendHeader}>
            <Text style={styles.cardTitle}>Recommend</Text>
            <Button
              label="View"
              variant="secondary"
              size="small"
              fullWidth={false}
              onPress={() => navigation.navigate("CakeDetails")}
            />
          </View>
          <Text style={styles.cardText}>Banana Sandwich is trending today for a quick and healthy start.</Text>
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
    gap: SPACING.lg,
  },
  subtitle: {
    marginTop: -8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  categoryCard: {
    borderRadius: 28,
  },
  recommendCard: {
    borderRadius: 28,
  },
  recommendHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: SPACING.md,
  },
  cardTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
  },
  cardText: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
    marginTop: 6,
  },
  cardButtonWrap: {
    marginTop: 14,
  },
});
