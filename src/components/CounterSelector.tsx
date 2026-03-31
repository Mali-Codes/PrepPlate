import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "../theme/colors";

interface CounterSelectorProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export const CounterSelector = ({
  label,
  value,
  onChange,
  min = 0,
  max = 6,
}: CounterSelectorProps) => {
  return (
    <View style={styles.wrapper}>
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.helper}>Tap to match your ideal day.</Text>
      </View>
      <View style={styles.controls}>
        <Pressable
          onPress={() => onChange(Math.max(min, value - 1))}
          style={styles.button}
        >
          <Text style={styles.buttonLabel}>-</Text>
        </Pressable>
        <Text style={styles.value}>{value}</Text>
        <Pressable
          onPress={() => onChange(Math.min(max, value + 1))}
          style={styles.button}
        >
          <Text style={styles.buttonLabel}>+</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  helper: {
    marginTop: 4,
    fontSize: 13,
    color: colors.textSecondary,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonLabel: {
    fontSize: 22,
    color: colors.textPrimary,
  },
  value: {
    minWidth: 24,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: colors.textPrimary,
  },
});