"use client";

import { Text, View } from "react-native";

export default function WelcomeBanner() {
  return (
    <View
      accessibilityRole="header"
      className="welcome-banner mx-5 md:mx-16 mt-4 gap-1.5 rounded-[18px] border border-white/35 bg-white/10 px-3.5 py-2.5 shadow-lg"
    >
      <Text className="font-sans text-[11px] font-medium text-white/90">Nevers, France</Text>
      <Text className="font-sans text-[32px] font-bold leading-9 tracking-tight text-white">Bonjour Thomas</Text>
      <Text className="font-sans text-[14px] text-white/90">Voici la météo actuelle.</Text>
    </View>
  );
}
