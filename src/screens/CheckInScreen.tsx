import React, { useEffect } from "react";
import { Image, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { COLORS, TYPOGRAPHY } from "../theme";

const CHECKIN_IMAGE = "https://www.figma.com/api/mcp/asset/6a492924-2687-4a85-b608-e62594cbb383";

type Props = NativeStackScreenProps<RootStackParamList, "CheckIn">;

export const CheckInScreen = ({ navigation }: Props) => {
  useEffect(() => {
    const timeout = setTimeout(() => {
      navigation.replace("Question1");
    }, 1000);

    return () => clearTimeout(timeout);
  }, [navigation]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient colors={["rgba(244,139,161,0.30)", COLORS.white]} style={styles.container}>
        <View style={styles.circle}>
          <Image source={{ uri: CHECKIN_IMAGE }} style={styles.image} resizeMode="cover" />
        </View>

        <Text style={styles.title}>Join the path of self-restoration!</Text>
        <Text style={styles.subtitle}>Your well-being is our priority.</Text>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  circle: {
    width: 310,
    height: 310,
    borderRadius: 155,
    backgroundColor: "#F1F1F1",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 182,
    height: 182,
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
  },
  title: {
    marginTop: 40,
    fontSize: 32,
    fontWeight: "800",
    lineHeight: 38,
    textAlign: "center",
    color: "#000000",
    maxWidth: 320,
  },
  subtitle: {
    marginTop: 16,
    fontSize: TYPOGRAPHY.body,
    fontWeight: "300",
    lineHeight: 22,
    letterSpacing: 0.64,
    textAlign: "center",
    color: "#000000",
  },
});
