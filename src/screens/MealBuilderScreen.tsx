import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { FoodListItem } from "../components/FoodListItem";
import { Screen } from "../components/Screen";
import { SectionCard } from "../components/SectionCard";
import { useAppContext } from "../context/AppContext";
import { colors } from "../theme/colors";
import { RootStackParamList } from "../types";
import { calculateMealTotals } from "../utils/plan";

type Props = NativeStackScreenProps<RootStackParamList, "MealBuilder">;

export const MealBuilderScreen = ({ navigation }: Props) => {
  const { foods, saveMeal, savedMeals } = useAppContext();
  const [selectedFoods, setSelectedFoods] = useState<string[]>([]);
  const [plateName, setPlateName] = useState("");

  const selectedFoodItems = useMemo(
    () =>
      selectedFoods
        .map((foodId) => foods.find((food) => food.id === foodId))
        .filter((food): food is (typeof foods)[number] => Boolean(food)),
    [foods, selectedFoods]
  );

  const totals = useMemo(() => {
    return calculateMealTotals(selectedFoodItems);
  }, [selectedFoodItems]);

  const addFood = (foodId: string) => {
    setSelectedFoods((currentFoods) => [...currentFoods, foodId]);
  };

  const removeFood = (foodId: string) => {
    setSelectedFoods((currentFoods) => {
      const itemIndex = currentFoods.lastIndexOf(foodId);

      if (itemIndex === -1) {
        return currentFoods;
      }

      return currentFoods.filter((_, index) => index !== itemIndex);
    });
  };

  const getFoodCount = (foodId: string) => {
    return selectedFoods.filter((id) => id === foodId).length;
  };

  const handleSavePlate = () => {
    saveMeal(plateName, selectedFoodItems);
    setPlateName("");
    setSelectedFoods([]);
    navigation.navigate("DailyPlan");
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Build a repeatable plate.</Text>
        <Text style={styles.body}>
          Start with foods you already trust. Add or remove items and watch the totals update as
          you go.
        </Text>
      </View>

      <SectionCard title="Plate totals">
        <View style={styles.metricsRow}>
          <View style={[styles.metricCard, styles.metricPrimary]}>
            <Text style={styles.metricValue}>{totals.calories}</Text>
            <Text style={styles.metricLabel}>Calories</Text>
          </View>
          <View style={[styles.metricCard, styles.metricWarm]}>
            <Text style={styles.metricValue}>{totals.protein}g</Text>
            <Text style={styles.metricLabel}>Protein</Text>
          </View>
        </View>
        <TextInput
          onChangeText={setPlateName}
          placeholder="Name this plate"
          placeholderTextColor={colors.textSecondary}
          style={styles.nameInput}
          value={plateName}
        />
      </SectionCard>

      <SectionCard title="Foods">
        {foods.map((food) => (
          <FoodListItem
            count={getFoodCount(food.id)}
            food={food}
            key={food.id}
            onAdd={() => addFood(food.id)}
            onRemove={() => removeFood(food.id)}
          />
        ))}
      </SectionCard>

      <SectionCard
        subtitle={
          savedMeals.length > 0
            ? `${savedMeals.length} saved plate${savedMeals.length === 1 ? "" : "s"} ready to reuse.`
            : "Saved plates will show up here once you create one."
        }
        title="Saved plate habit"
      >
        <Text style={styles.savedHint}>
          Keeping reusable combinations makes future planning much faster and more consistent.
        </Text>
      </SectionCard>

      <View style={styles.actions}>
        <AppButton
          disabled={!plateName.trim() || selectedFoodItems.length === 0}
          label="Save plate and plan my day"
          onPress={handleSavePlate}
        />
        <AppButton
          label="Skip to daily plan"
          onPress={() => navigation.navigate("DailyPlan")}
          variant="secondary"
        />
      </View>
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
  metricsRow: {
    flexDirection: "row",
    gap: 12,
  },
  metricCard: {
    flex: 1,
    borderRadius: 18,
    padding: 16,
    gap: 6,
  },
  metricPrimary: {
    backgroundColor: colors.accentSoft,
  },
  metricWarm: {
    backgroundColor: colors.warmSoft,
  },
  metricValue: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  metricLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  nameInput: {
    backgroundColor: colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.textPrimary,
  },
  savedHint: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.textPrimary,
  },
  actions: {
    gap: 10,
  },
});