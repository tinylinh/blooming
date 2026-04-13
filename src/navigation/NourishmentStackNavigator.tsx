import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NourishmentStackParamList } from "./types";
import { NourishmentScreen } from "../screens/nourishment/NourishmentScreen";
import { MealScheduleScreen } from "../screens/nourishment/MealScheduleScreen";
import { BreakfastScreen } from "../screens/nourishment/BreakfastScreen";
import { CakeCategoryScreen } from "../screens/nourishment/CakeCategoryScreen";
import { CakeDetailsScreen } from "../screens/nourishment/CakeDetailsScreen";

const Stack = createNativeStackNavigator<NourishmentStackParamList>();

export const NourishmentStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Nourishment" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Nourishment" component={NourishmentScreen} />
      <Stack.Screen name="MealSchedule" component={MealScheduleScreen} />
      <Stack.Screen name="Breakfast" component={BreakfastScreen} />
      <Stack.Screen name="CakeCategory" component={CakeCategoryScreen} />
      <Stack.Screen name="CakeDetails" component={CakeDetailsScreen} />
    </Stack.Navigator>
  );
};

