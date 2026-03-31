import { Pressable, StyleSheet, Switch, Text, View } from "react-native";

import { DailyPlanSlot, Meal } from "../types";
import { colors } from "../theme/colors";

interface SlotCardProps {
  slot: DailyPlanSlot;
  assignedMeal?: Meal;
  onAssignPress: () => void;
  onToggleEaten: () => void;
}

export const SlotCard = ({
  slot,
  assignedMeal,
  onAssignPress,
  onToggleEaten,
}: SlotCardProps) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{slot.label}</Text>
          <Text style={styles.subtitle}>
            Target: {slot.targetCalories} cal
          </Text>
        </View>
        <View
          style={[
            styles.badge,
            slot.slotType === "meal" ? styles.mealBadge : styles.snackBadge,
          ]}
        >
          <Text style={styles.badgeLabel}>{slot.slotType}</Text>
        </View>
      </View>

      <Pressable onPress={onAssignPress} style={styles.assignment}>
        <Text style={styles.assignmentLabel}>
          {assignedMeal ? assignedMeal.name : "Choose a saved plate"}
        </Text>
        <Text style={styles.assignmentMeta}>
          {assignedMeal
            ? `${assignedMeal.totalCalories} cal • ${assignedMeal.totalProtein}g protein`
            : "Tap to assign"}
        </Text>
      </Pressable>

      <View style={styles.footer}>
        <Text style={styles.eatenLabel}>Eaten</Text>
        <Switch
          onValueChange={onToggleEaten}
          thumbColor={slot.eaten ? colors.white : colors.white}
          trackColor={{ false: colors.border, true: colors.success }}
          value={slot.eaten}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 18,
    gap: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: colors.textSecondary,
  },
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignSelf: "flex-start",
  },
  mealBadge: {
    backgroundColor: colors.accentSoft,
  },
  snackBadge: {
    backgroundColor: colors.warmSoft,
  },
  badgeLabel: {
    textTransform: "capitalize",
    fontSize: 12,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  assignment: {
    backgroundColor: colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 4,
  },
  assignmentLabel: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  assignmentMeta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  eatenLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textPrimary,
  },
});