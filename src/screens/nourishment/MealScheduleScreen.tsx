import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { NourishmentStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<NourishmentStackParamList, "MealSchedule">;

export const MealScheduleScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Meal Schedule" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Choose a meal to continue your nourishment journey.</Text>

        <View style={styles.list}>
          <Card style={styles.mealCard}>
            <Text style={styles.mealTitle}>Breakfast</Text>
            <Text style={styles.mealText}>Start your day with nutritious energy.</Text>
            <View style={styles.cardButtonWrap}>
              <Button label="Select" onPress={() => navigation.navigate("Breakfast")} />
            </View>
          </Card>

          <Card style={styles.mealCard}>
            <Text style={styles.mealTitle}>Lunch</Text>
            <Text style={styles.mealText}>Balanced proteins and fibers for the afternoon.</Text>
          </Card>

          <Card style={styles.mealCard}>
            <Text style={styles.mealTitle}>Dinner</Text>
            <Text style={styles.mealText}>Keep it light and calming before bedtime.</Text>
          </Card>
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
    paddingBottom: 24,
    gap: SPACING.lg,
  },
  subtitle: {
    marginTop: -8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  list: {
    gap: SPACING.md,
  },
  mealCard: {
    borderRadius: 28,
  },
  mealTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
  },
  mealText: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
    marginTop: 6,
  },
  cardButtonWrap: {
    marginTop: 14,
  },
});

