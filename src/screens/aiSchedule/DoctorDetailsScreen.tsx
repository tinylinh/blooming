import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { AIScheduleStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<AIScheduleStackParamList, "DoctorDetails">;

export const DoctorDetailsScreen = ({ navigation }: Props) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Doctor Details" onBack={() => navigation.goBack()} />

        <Card style={styles.card}>
          <Text style={styles.heading}>Profile</Text>
          <Text style={styles.text}>• Dr. Amelia Carter{"\n"}• Internal Medicine{"\n"}• Available: Mon-Fri{"\n"}• Rating: 4.8/5</Text>
        </Card>

        <Card style={styles.card}>
          <Text style={styles.heading}>Consultation</Text>
          <Text style={styles.text}>
            Focuses on personalized treatment plans and preventive care with clear follow-up guidance.
          </Text>
        </Card>

        <View style={styles.backAction}>
          <Button label="Back" onPress={() => navigation.goBack()} />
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
    borderRadius: 24,
  },
  heading: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "700",
    marginBottom: 8,
  },
  text: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 21,
  },
  backAction: {
    marginTop: SPACING.xs,
  },
});

