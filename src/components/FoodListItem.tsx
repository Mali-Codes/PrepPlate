import { Pressable, StyleSheet, Text, View } from "react-native";

import { Food } from "../types";
import { colors } from "../theme/colors";

interface FoodListItemProps {
  food: Food;
  count: number;
  onAdd: () => void;
  onRemove: () => void;
}

export const FoodListItem = ({
  food,
  count,
  onAdd,
  onRemove,
}: FoodListItemProps) => {
  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name}>{food.name}</Text>
        <Text style={styles.meta}>
          {food.calories} cal • {food.protein}g protein
        </Text>
      </View>
      <View style={styles.actions}>
        <Pressable disabled={count === 0} onPress={onRemove} style={styles.actionButton}>
          <Text style={styles.actionLabel}>-</Text>
        </Pressable>
        <Text style={styles.count}>{count}</Text>
        <Pressable onPress={onAdd} style={[styles.actionButton, styles.addButton]}>
          <Text style={styles.actionLabel}>+</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  meta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  addButton: {
    backgroundColor: colors.accentSoft,
  },
  actionLabel: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  count: {
    minWidth: 18,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    color: colors.textPrimary,
  },
});