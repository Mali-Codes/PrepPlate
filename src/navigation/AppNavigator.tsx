import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { colors } from "../theme/colors";
import { RootStackParamList } from "../types";
import { DailyPlanScreen } from "../screens/DailyPlanScreen";
import { HowItWorksScreen } from "../screens/HowItWorksScreen";
import { MealBuilderScreen } from "../screens/MealBuilderScreen";
import { SetupScreen } from "../screens/SetupScreen";
import { WelcomeScreen } from "../screens/WelcomeScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.background,
    text: colors.textPrimary,
    primary: colors.accent,
    border: colors.border,
  },
};

export const AppNavigator = () => {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{
          headerShadowVisible: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.textPrimary,
          headerTitleStyle: { fontWeight: "700" },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          component={WelcomeScreen}
          name="Welcome"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          component={HowItWorksScreen}
          name="HowItWorks"
          options={{ title: "How It Works" }}
        />
        <Stack.Screen component={SetupScreen} name="Setup" options={{ title: "Your Setup" }} />
        <Stack.Screen
          component={MealBuilderScreen}
          name="MealBuilder"
          options={{ title: "Build a Plate" }}
        />
        <Stack.Screen
          component={DailyPlanScreen}
          name="DailyPlan"
          options={{ title: "Today’s Plan" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};