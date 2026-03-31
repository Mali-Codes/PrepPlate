import { DailyPlanSlot, Food, UserGoals } from "../types";

export const calculateMealTotals = (foods: Food[]) => {
  return foods.reduce(
    (totals, food) => ({
      calories: totals.calories + food.calories,
      protein: totals.protein + food.protein,
    }),
    { calories: 0, protein: 0 }
  );
};

export const buildDailyPlan = (goals: UserGoals): DailyPlanSlot[] => {
  const totalSlots = goals.mealsPerDay + goals.snacksPerDay;

  if (totalSlots === 0) {
    return [];
  }

  const snackCalories =
    goals.snacksPerDay > 0
      ? Math.round((goals.calorieTarget * 0.2) / goals.snacksPerDay)
      : 0;
  const mealCaloriesPool = goals.calorieTarget - snackCalories * goals.snacksPerDay;
  const mealCalories =
    goals.mealsPerDay > 0
      ? Math.round(mealCaloriesPool / goals.mealsPerDay)
      : 0;

  const mealSlots: DailyPlanSlot[] = Array.from({ length: goals.mealsPerDay }, (_, index) => ({
    id: `meal-${index + 1}`,
    label: `Meal ${index + 1}`,
    slotType: "meal",
    order: index + 1,
    targetCalories: mealCalories,
    eaten: false,
  }));

  const snackSlots: DailyPlanSlot[] = Array.from(
    { length: goals.snacksPerDay },
    (_, index) => ({
      id: `snack-${index + 1}`,
      label: `Snack ${index + 1}`,
      slotType: "snack",
      order: goals.mealsPerDay + index + 1,
      targetCalories: snackCalories,
      eaten: false,
    })
  );

  return [...mealSlots, ...snackSlots];
};