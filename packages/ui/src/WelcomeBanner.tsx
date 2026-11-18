"use client";

import { Text, View } from "react-native";

/**
 * WelcomeBanner component displaying location greeting and status subtitle for mobile.
 */
export default function WelcomeBanner() {
  return (
    <View
      accessibilityRole="header"
      className="welcome-banner mx-4 gap-1 rounded-[20px] border border-white/45 bg-white/15 px-4 py-3.5 shadow-sm md:mx-16"
    >
      <Text className="font-sans text-[12px] font-medium text-white/90">Nevers, France</Text>
      <Text className="font-sans text-[28px] font-bold leading-8 tracking-tight text-white md:text-[32px]">
        Bonjour Thomas
      </Text>
      <Text className="font-sans text-[14px] text-white/90">Voici la météo actuelle.</Text>
    </View>
  );
}