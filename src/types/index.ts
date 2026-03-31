export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
}

export interface Meal {
  id: string;
  name: string;
  foods: Food[];
  totalCalories: number;
  totalProtein: number;
}

export interface DailyPlanSlot {
  id: string;
  label: string;
  slotType: "meal" | "snack";
  order: number;
  targetCalories: number;
  assignedMealId?: string;
  eaten: boolean;
}

export interface UserGoals {
  calorieTarget: number;
  proteinTarget: number;
  mealsPerDay: number;
  snacksPerDay: number;
}

export type RootStackParamList = {
  Welcome: undefined;
  HowItWorks: undefined;
  Setup: undefined;
  MealBuilder: undefined;
  DailyPlan: undefined;
};