import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";

import { AppButton } from "../components/AppButton";
import { CounterSelector } from "../components/CounterSelector";
import { NumberInputCard } from "../components/NumberInputCard";
import { Screen } from "../components/Screen";
import { SectionCard } from "../components/SectionCard";
import { useAppContext } from "../context/AppContext";
import { colors } from "../theme/colors";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Setup">;

export const SetupScreen = ({ navigation }: Props) => {
  const { updateGoals, userGoals } = useAppContext();
  const [calorieTarget, setCalorieTarget] = useState(String(userGoals.calorieTarget));
  const [proteinTarget, setProteinTarget] = useState(String(userGoals.proteinTarget));
  const [mealsPerDay, setMealsPerDay] = useState(userGoals.mealsPerDay);
  const [snacksPerDay, setSnacksPerDay] = useState(userGoals.snacksPerDay);

  const handleSave = () => {
    updateGoals({
      calorieTarget: Number(calorieTarget) || 0,
      proteinTarget: Number(proteinTarget) || 0,
      mealsPerDay,
      snacksPerDay,
    });

    navigation.navigate("MealBuilder");
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Let’s shape your baseline.</Text>
        <Text style={styles.body}>
          Keep it simple. You can always refine targets later once you’ve built momentum.
        </Text>
      </View>

      <SectionCard title="Targets">
        <NumberInputCard
          helper="A daily target that gives your plan direction."
          label="Calories"
          onChangeText={setCalorieTarget}
          value={calorieTarget}
        />
        <NumberInputCard
          helper="A daily protein goal to support your meals."
          label="Protein (grams)"
          onChangeText={setProteinTarget}
          value={proteinTarget}
        />
      </SectionCard>

      <SectionCard title="Daily rhythm" subtitle="Choose the number of eating moments you want to prep for.">
        <CounterSelector label="Meals per day" onChange={setMealsPerDay} value={mealsPerDay} />
        <CounterSelector label="Snacks per day" onChange={setSnacksPerDay} value={snacksPerDay} />
      </SectionCard>

      <AppButton label="Save setup and build a plate" onPress={handleSave} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    gap: 10,
    marginTop: 8,
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textSecondary,
  },
});