import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { AIScheduleStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<AIScheduleStackParamList, "DoctorInfo">;

export const DoctorInfoScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Doctor Info" onBack={() => navigation.goBack()} />

        <Card style={styles.card}>
          <Text style={styles.name}>Dr. Amelia Carter</Text>
          <Text style={styles.meta}>Internal Medicine • 12 years experience</Text>
          <Text style={styles.desc}>Specialized in stress-related conditions and sleep support planning.</Text>
        </Card>

        <View style={styles.actions}>
          <Button label="Info" onPress={() => navigation.navigate("DoctorDetails")} />
          <Button label="Favourite" variant="secondary" onPress={() => navigation.navigate("FaveServices")} />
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
    gap: SPACING.md,
  },
  card: {
    borderRadius: 28,
  },
  name: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.title,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  meta: {
    marginTop: 4,
    color: COLORS.primary,
    fontSize: TYPOGRAPHY.caption,
    fontWeight: "700",
  },
  desc: {
    marginTop: 8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 21,
  },
  actions: {
    gap: SPACING.sm,
  },
});

