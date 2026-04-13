import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RestStackParamList } from "./types";
import { RestScreen } from "../screens/rest/RestScreen";
import { SleepScheduleScreen } from "../screens/rest/SleepScheduleScreen";
import { AddAlarmScreen } from "../screens/rest/AddAlarmScreen";
import { SleepTrackerScreen } from "../screens/rest/SleepTrackerScreen";
import { SoundScreen } from "../screens/rest/SoundScreen";

const Stack = createNativeStackNavigator<RestStackParamList>();

export const RestStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Rest" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Rest" component={RestScreen} />
      <Stack.Screen name="SleepSchedule" component={SleepScheduleScreen} />
      <Stack.Screen name="AddAlarm" component={AddAlarmScreen} />
      <Stack.Screen name="SleepTracker" component={SleepTrackerScreen} />
      <Stack.Screen name="Sound" component={SoundScreen} />
    </Stack.Navigator>
  );
};

