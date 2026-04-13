import React, { useState } from "react";
import { SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../../components/Header";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { AIScheduleStackParamList } from "../../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme";

type Props = NativeStackScreenProps<AIScheduleStackParamList, "AIChatBox">;

export const AIScheduleChatBoxScreen = ({ navigation }: Props) => {
  const [message, setMessage] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Header title="AI Chat Box" onBack={() => navigation.goBack()} />

        <ScrollView style={styles.chatArea} contentContainerStyle={styles.chatContent}>
          <Card style={styles.aiBubble}>
            <Text style={styles.bubbleText}>Tell me your symptoms and preferred time for a doctor appointment.</Text>
          </Card>
          <Card style={styles.userBubble}>
            <Text style={styles.bubbleText}>I prefer tomorrow morning.</Text>
          </Card>
        </ScrollView>

        <View style={styles.inputWrap}>
          <TextInput
            style={styles.input}
            placeholder="Type your message..."
            placeholderTextColor={COLORS.textMuted}
            value={message}
            onChangeText={setMessage}
          />
          <Button label="Send" size="small" fullWidth={false} onPress={() => setMessage("")} />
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
    paddingBottom: 16,
    gap: SPACING.md,
  },
  chatArea: {
    flex: 1,
  },
  chatContent: {
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  aiBubble: {
    alignSelf: "flex-start",
    maxWidth: "84%",
    borderRadius: 18,
  },
  userBubble: {
    alignSelf: "flex-end",
    maxWidth: "84%",
    borderRadius: 18,
    backgroundColor: COLORS.accentSoft,
    borderColor: COLORS.accent,
  },
  bubbleText: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.caption,
    lineHeight: 20,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  input: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.caption,
  },
});

