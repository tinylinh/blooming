import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AIScheduleStackParamList } from "./types";
import { AIScheduleScreen } from "../screens/aiSchedule/AIScheduleScreen";
import { AIScheduleChatBoxScreen } from "../screens/aiSchedule/AIScheduleChatBoxScreen";
import { DoctorInfoScreen } from "../screens/aiSchedule/DoctorInfoScreen";
import { DoctorDetailsScreen } from "../screens/aiSchedule/DoctorDetailsScreen";
import { FaveServicesScreen } from "../screens/aiSchedule/FaveServicesScreen";

const Stack = createNativeStackNavigator<AIScheduleStackParamList>();

export const AIScheduleStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="AISchedule" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AISchedule" component={AIScheduleScreen} />
      <Stack.Screen name="AIChatBox" component={AIScheduleChatBoxScreen} />
      <Stack.Screen name="DoctorInfo" component={DoctorInfoScreen} />
      <Stack.Screen name="DoctorDetails" component={DoctorDetailsScreen} />
      <Stack.Screen name="FaveServices" component={FaveServicesScreen} />
    </Stack.Navigator>
  );
};

