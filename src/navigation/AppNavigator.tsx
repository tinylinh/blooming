import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/HomeScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { CheckInScreen } from "../screens/CheckInScreen";
import { Question1Screen } from "../screens/Question1Screen";
import { Question2Screen } from "../screens/Question2Screen";
import { Question3Screen } from "../screens/Question3Screen";
import { EndScreen } from "../screens/EndScreen";
import { RootStackParamList } from "./types";
import { NourishmentStackNavigator } from "./NourishmentStackNavigator";
import { RestStackNavigator } from "./RestStackNavigator";
import { JournalingStackNavigator } from "./JournalingStackNavigator";
import { AIScheduleStackNavigator } from "./AIScheduleStackNavigator";

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="CheckIn" component={CheckInScreen} />
      <Stack.Screen name="Question1" component={Question1Screen} />
      <Stack.Screen name="Question2" component={Question2Screen} />
      <Stack.Screen name="Question3" component={Question3Screen} />
      <Stack.Screen name="End" component={EndScreen} />
      <Stack.Screen name="NourishmentStack" component={NourishmentStackNavigator} />
      <Stack.Screen name="RestStack" component={RestStackNavigator} />
      <Stack.Screen name="JournalingStack" component={JournalingStackNavigator} />
      <Stack.Screen name="AIScheduleStack" component={AIScheduleStackNavigator} />
    </Stack.Navigator>
  );
};
