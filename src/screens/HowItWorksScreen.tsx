import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionCard } from "../components/SectionCard";
import { colors } from "../theme/colors";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "HowItWorks">;

const steps = [
  {
    title: "Set your targets",
    description: "Choose calories, protein, and how many meals and snacks you want each day.",
  },
  {
    title: "Build plates",
    description: "Create simple meal combinations from foods you already enjoy eating.",
  },
  {
    title: "Fill today’s plan",
    description: "Assign your saved plates to daily slots and mark them off as you go.",
  },
];

export const HowItWorksScreen = ({ navigation }: Props) => {
  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>A lighter way to stay consistent.</Text>
        <Text style={styles.body}>
          The app keeps the structure simple so your energy can go into following the plan, not
          managing the plan.
        </Text>
      </View>

      {steps.map((step, index) => (
        <SectionCard
          key={step.title}
          subtitle={step.description}
          title={`${index + 1}. ${step.title}`}
        />
      ))}

      <AppButton label="Start setup" onPress={() => navigation.navigate("Setup")} />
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