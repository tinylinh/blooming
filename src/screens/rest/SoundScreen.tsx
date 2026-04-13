import React, { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { TagOption } from "../../components/TagOption";
import { Button } from "../../components/Button";
import { RestStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<RestStackParamList, "Sound">;

const SOUNDS = ["Rain", "Ocean", "Piano", "White Noise", "Forest"];

export const SoundScreen = ({ navigation }: Props) => {
  const [selectedSound, setSelectedSound] = useState("Rain");

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Sound" onBack={() => navigation.goBack()} />
        <Text style={styles.subtitle}>Pick a sound to support better rest.</Text>

        <Card style={styles.soundCard}>
          <Text style={styles.cardTitle}>Available Sounds</Text>
          <View style={styles.tagsRow}>
            {SOUNDS.map((sound) => (
              <TagOption
                key={sound}
                label={sound}
                selected={selectedSound === sound}
                onPress={() => setSelectedSound(sound)}
              />
            ))}
          </View>
        </Card>

        <View style={styles.actionWrap}>
          <Button label="Save" rightIcon onPress={() => navigation.goBack()} />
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
    paddingBottom: 32,
    gap: SPACING.lg,
  },
  subtitle: {
    marginTop: -8,
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  soundCard: {
    borderRadius: 24,
    gap: SPACING.md,
  },
  cardTitle: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "700",
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.xs,
  },
  actionWrap: {
    marginTop: "auto",
  },
});

