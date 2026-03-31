import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useMemo, useState } from "react";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionCard } from "../components/SectionCard";
import { SlotCard } from "../components/SlotCard";
import { useAppContext } from "../context/AppContext";
import { colors } from "../theme/colors";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "DailyPlan">;

export const DailyPlanScreen = ({ navigation }: Props) => {
  const { assignMealToSlot, dailyPlanSlots, savedMeals, toggleSlotEaten, userGoals } =
    useAppContext();
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);

  const completionCount = useMemo(
    () => dailyPlanSlots.filter((slot) => slot.eaten).length,
    [dailyPlanSlots]
  );

  const activeSlot = dailyPlanSlots.find((slot) => slot.id === activeSlotId);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Your daily plan is ready.</Text>
        <Text style={styles.body}>
          {userGoals.calorieTarget} daily calories split across {dailyPlanSlots.length} planned
          slots. Assign saved plates where they fit best.
        </Text>
      </View>

      <SectionCard title="Today at a glance">
        <View style={styles.summaryRow}>
          <View style={styles.summaryBlock}>
            <Text style={styles.summaryValue}>{dailyPlanSlots.length}</Text>
            <Text style={styles.summaryLabel}>Slots</Text>
          </View>
          <View style={styles.summaryBlock}>
            <Text style={styles.summaryValue}>{savedMeals.length}</Text>
            <Text style={styles.summaryLabel}>Saved plates</Text>
          </View>
          <View style={styles.summaryBlock}>
            <Text style={styles.summaryValue}>
              {completionCount}/{dailyPlanSlots.length}
            </Text>
            <Text style={styles.summaryLabel}>Done</Text>
          </View>
        </View>
      </SectionCard>

      {dailyPlanSlots.map((slot) => {
        const assignedMeal = savedMeals.find((meal) => meal.id === slot.assignedMealId);

        return (
          <SlotCard
            assignedMeal={assignedMeal}
            key={slot.id}
            onAssignPress={() => setActiveSlotId(slot.id)}
            onToggleEaten={() => toggleSlotEaten(slot.id)}
            slot={slot}
          />
        );
      })}

      <AppButton label="Build another plate" onPress={() => navigation.navigate("MealBuilder")} />

      <Modal animationType="slide" transparent visible={Boolean(activeSlot)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {activeSlot ? `Assign a plate to ${activeSlot.label}` : "Assign a plate"}
            </Text>
            <Text style={styles.modalSubtitle}>
              Pick from your saved combinations for a faster daily setup.
            </Text>

            <View style={styles.modalContent}>
              {savedMeals.length === 0 ? (
                <Text style={styles.emptyText}>
                  Save a plate in the meal builder first, then come back to assign it here.
                </Text>
              ) : (
                savedMeals.map((meal) => (
                  <Pressable
                    key={meal.id}
                    onPress={() => {
                      if (activeSlotId) {
                        assignMealToSlot(activeSlotId, meal.id);
                      }
                      setActiveSlotId(null);
                    }}
                    style={styles.mealOption}
                  >
                    <Text style={styles.mealOptionTitle}>{meal.name}</Text>
                    <Text style={styles.mealOptionMeta}>
                      {meal.totalCalories} cal • {meal.totalProtein}g protein
                    </Text>
                  </Pressable>
                ))
              )}
            </View>

            <AppButton label="Close" onPress={() => setActiveSlotId(null)} variant="secondary" />
          </View>
        </View>
      </Modal>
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
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  summaryBlock: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    alignItems: "center",
    gap: 6,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  summaryLabel: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(24, 24, 20, 0.32)",
    justifyContent: "flex-end",
    padding: 16,
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    padding: 20,
    gap: 16,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  modalSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
  },
  modalContent: {
    gap: 10,
  },
  mealOption: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 14,
    gap: 4,
  },
  mealOptionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  mealOptionMeta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
});