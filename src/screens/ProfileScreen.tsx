import React from "react";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Header } from "../components/Header";
import { Card } from "../components/Card";
import { RootStackParamList } from "../navigation/types";
import { COLORS, SPACING, TYPOGRAPHY } from "../theme";

const PROFILE_IMAGE = "https://www.figma.com/api/mcp/asset/238518ac-8ffa-4099-9be1-22e365f21b25";

type Props = NativeStackScreenProps<RootStackParamList, "Profile">;

type ListItemProps = {
  label: string;
  onPress?: () => void;
  isLast?: boolean;
};

const ListItem = ({ label, onPress, isLast = false }: ListItemProps) => {
  return (
    <Pressable style={[styles.listItem, isLast && styles.lastListItem]} onPress={onPress}>
      <Text style={styles.listLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
    </Pressable>
  );
};

type AvatarProps = {
  uri: string;
};

const Avatar = ({ uri }: AvatarProps) => {
  return <Image source={{ uri }} style={styles.avatar} />;
};

export const ProfileScreen = ({ navigation }: Props) => {
  const items = ["Edit Profile", "Notifications", "Preferences", "Logout"];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <Header title="Profile" onBack={() => navigation.goBack()} />

        <Card style={styles.profileCard}>
          <Avatar uri={PROFILE_IMAGE} />
          <View style={styles.identity}>
            <Text style={styles.greeting}>Hi Saad Shaikh!!</Text>
            <Text style={styles.username}>@saad.shaikh</Text>
          </View>
        </Card>

        <Card style={styles.listCard}>
          {items.map((item, index) => (
            <ListItem key={item} label={item} onPress={() => {}} isLast={index === items.length - 1} />
          ))}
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
    gap: SPACING.md,
  },
  profileCard: {
    borderRadius: 28,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingVertical: 18,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
  },
  identity: {
    gap: 4,
  },
  greeting: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.bodyLg,
    fontWeight: "800",
    letterSpacing: -0.2,
  },
  username: {
    color: COLORS.textBody,
    fontSize: TYPOGRAPHY.caption,
  },
  listCard: {
    borderRadius: 24,
    paddingVertical: 8,
    paddingHorizontal: 0,
  },
  listItem: {
    minHeight: 54,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  listLabel: {
    color: COLORS.textDark,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "600",
  },
  lastListItem: {
    borderBottomWidth: 0,
  },
});
