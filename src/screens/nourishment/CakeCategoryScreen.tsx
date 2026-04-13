import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { TagOption } from "../../components/TagOption";
import { Button } from "../../components/Button";
import { NourishmentStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<NourishmentStackParamList, "CakeCategory">;

const ITEMS = ["Banana Sandwich", "Chocolate Oat Cake", "Berry Yogurt Slice", "Honey Nut Muffin"];

export const CakeCategoryScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Cake Category" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Choose a cake option for your breakfast plan.</Text>

        <View style={styles.tagsRow}>
          <TagOption label="Healthy" selected />
          <TagOption label="Low Sugar" />
          <TagOption label="High Protein" />
        </View>

        <View style={styles.list}>
          {ITEMS.map((item) => (
            <Card key={item} style={styles.itemCard}>
              <Text style={styles.itemTitle}>{item}</Text>
              <Text style={styles.itemText}>Balanced ingredients and friendly morning energy.</Text>
              {item === "Banana Sandwich" ? (
                <View style={styles.itemAction}>
                  <Button
                    label="Select"
                    fullWidth={false}
                    size="small"
                    onPress={() => navigation.navigate("CakeDetails")}
                  />
                </View>
              ) : null}
            </Card>
          ))}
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
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  list: {
    gap: SPACING.sm,
  },
  itemCard: {
    borderRadius: 24,
  },
  itemTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "800",
  },
  itemText: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
    marginTop: 6,
  },
  itemAction: {
    marginTop: 12,
  },
});

