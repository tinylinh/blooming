import { NavigatorScreenParams } from "@react-navigation/native";

export type NourishmentStackParamList = {
  Nourishment: undefined;
  MealSchedule: undefined;
  Breakfast: undefined;
  CakeCategory: undefined;
  CakeDetails: undefined;
};

export type RestStackParamList = {
  Rest: undefined;
  SleepSchedule: undefined;
  AddAlarm: undefined;
  SleepTracker: undefined;
  Sound: undefined;
};

export type JournalingStackParamList = {
  Journaling: undefined;
  ConfideInAI: undefined;
  AIChatBox: undefined;
};

export type AIScheduleStackParamList = {
  AISchedule: undefined;
  AIChatBox: undefined;
  DoctorInfo: undefined;
  DoctorDetails: undefined;
  FaveServices: undefined;
};

export type RootStackParamList = {
  Home: undefined;
  Profile: undefined;
  CheckIn: undefined;
  Question1: undefined;
  Question2: undefined;
  Question3: undefined;
  End: undefined;
  NourishmentStack: NavigatorScreenParams<NourishmentStackParamList>;
  RestStack: NavigatorScreenParams<RestStackParamList>;
  JournalingStack: NavigatorScreenParams<JournalingStackParamList>;
  AIScheduleStack: NavigatorScreenParams<AIScheduleStackParamList>;
};
