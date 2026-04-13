import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { JournalingStackParamList } from "./types";
import { JournalingScreen } from "../screens/journaling/JournalingScreen";
import { ConfideInAIScreen } from "../screens/journaling/ConfideInAIScreen";
import { AIChatBoxScreen } from "../screens/journaling/AIChatBoxScreen";

const Stack = createNativeStackNavigator<JournalingStackParamList>();

export const JournalingStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Journaling" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Journaling" component={JournalingScreen} />
      <Stack.Screen name="ConfideInAI" component={ConfideInAIScreen} />
      <Stack.Screen name="AIChatBox" component={AIChatBoxScreen} />
    </Stack.Navigator>
  );
};

