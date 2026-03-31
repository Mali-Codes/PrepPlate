import {
  createContext,
  PropsWithChildren,
  useContext,
  useMemo,
  useState,
} from "react";

import { FOOD_OPTIONS } from "../data/foods";
import { buildDailyPlan, calculateMealTotals } from "../utils/plan";
import { DailyPlanSlot, Food, Meal, UserGoals } from "../types";

interface AppContextValue {
  foods: Food[];
  userGoals: UserGoals;
  savedMeals: Meal[];
  dailyPlanSlots: DailyPlanSlot[];
  updateGoals: (goals: UserGoals) => void;
  saveMeal: (name: string, foods: Food[]) => void;
  assignMealToSlot: (slotId: string, mealId: string) => void;
  toggleSlotEaten: (slotId: string) => void;
}

const defaultGoals: UserGoals = {
  calorieTarget: 2200,
  proteinTarget: 160,
  mealsPerDay: 3,
  snacksPerDay: 1,
};

const defaultMeals: Meal[] = [
  {
    id: "starter-plate",
    name: "Starter Chicken Plate",
    foods: [FOOD_OPTIONS[0], FOOD_OPTIONS[1], FOOD_OPTIONS[2]],
    totalCalories: 425,
    totalProtein: 39,
  },
];

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider = ({ children }: PropsWithChildren) => {
  const [userGoals, setUserGoals] = useState<UserGoals>(defaultGoals);
  const [savedMeals, setSavedMeals] = useState<Meal[]>(defaultMeals);
  const [dailyPlanSlots, setDailyPlanSlots] = useState<DailyPlanSlot[]>(
    buildDailyPlan(defaultGoals)
  );

  const updateGoals = (goals: UserGoals) => {
    setUserGoals(goals);
    setDailyPlanSlots(buildDailyPlan(goals));
  };

  const saveMeal = (name: string, foods: Food[]) => {
    const trimmedName = name.trim();

    if (!trimmedName || foods.length === 0) {
      return;
    }

    const totals = calculateMealTotals(foods);

    const meal: Meal = {
      id: `meal-${Date.now()}`,
      name: trimmedName,
      foods,
      totalCalories: totals.calories,
      totalProtein: totals.protein,
    };

    setSavedMeals((currentMeals) => [meal, ...currentMeals]);
  };

  const assignMealToSlot = (slotId: string, mealId: string) => {
    setDailyPlanSlots((currentSlots) =>
      currentSlots.map((slot) =>
        slot.id === slotId ? { ...slot, assignedMealId: mealId } : slot
      )
    );
  };

  const toggleSlotEaten = (slotId: string) => {
    setDailyPlanSlots((currentSlots) =>
      currentSlots.map((slot) =>
        slot.id === slotId ? { ...slot, eaten: !slot.eaten } : slot
      )
    );
  };

  const value = useMemo(
    () => ({
      foods: FOOD_OPTIONS,
      userGoals,
      savedMeals,
      dailyPlanSlots,
      updateGoals,
      saveMeal,
      assignMealToSlot,
      toggleSlotEaten,
    }),
    [dailyPlanSlots, savedMeals, userGoals]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }

  return context;
};