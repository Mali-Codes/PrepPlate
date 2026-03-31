import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, Text, View } from "react-native";

import { AppButton } from "../components/AppButton";
import { Screen } from "../components/Screen";
import { SectionCard } from "../components/SectionCard";
import { colors } from "../theme/colors";
import { RootStackParamList } from "../types";

type Props = NativeStackScreenProps<RootStackParamList, "Welcome">;

export const WelcomeScreen = ({ navigation }: Props) => {
  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.kicker}>PrepPlate</Text>
        <Text style={styles.title}>Build a meal prep rhythm that feels easy to repeat.</Text>
        <Text style={styles.body}>
          Set simple targets, create plates from foods you already like, and map them into a calm
          daily plan.
        </Text>
      </View>

      <SectionCard title="Why it works" subtitle="PrepPlate helps before the prep, not after the fact.">
        <View style={styles.bulletGroup}>
          <Text style={styles.bullet}>• Set targets once and build around them.</Text>
          <Text style={styles.bullet}>• Save repeatable meals instead of starting over.</Text>
          <Text style={styles.bullet}>• Check meals off without obsessing over perfection.</Text>
        </View>
      </SectionCard>

      <View style={styles.footer}>
        <AppButton label="See how it works" onPress={() => navigation.navigate("HowItWorks")} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  hero: {
    marginTop: 12,
    paddingTop: 24,
    gap: 14,
  },
  kicker: {
    alignSelf: "flex-start",
    backgroundColor: colors.accentSoft,
    color: colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  title: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.textSecondary,
  },
  bulletGroup: {
    gap: 10,
  },
  bullet: {
    fontSize: 15,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  footer: {
    marginTop: "auto",
    paddingBottom: 12,
  },
});