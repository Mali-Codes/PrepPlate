import { StyleSheet, Text, TextInput, View } from "react-native";

import { colors } from "../theme/colors";

interface NumberInputCardProps {
  label: string;
  helper: string;
  value: string;
  onChangeText: (value: string) => void;
}

export const NumberInputCard = ({
  label,
  helper,
  value,
  onChangeText,
}: NumberInputCardProps) => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.helper}>{helper}</Text>
      <TextInput
        keyboardType="number-pad"
        onChangeText={onChangeText}
        placeholder="0"
        placeholderTextColor={colors.textSecondary}
        style={styles.input}
        value={value}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  helper: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 18,
    color: colors.textPrimary,
  },
});