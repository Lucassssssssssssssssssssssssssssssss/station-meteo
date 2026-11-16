"use client";

import { CloudSun } from "lucide-react-native";
import { Text, View } from "react-native";

export default function WeatherSummaryCard() {
  return (
    <View
      accessibilityRole="summary"
      className="weather-card weather-summary-card mx-5 md:mx-0"
    >
      {/* Top: Station & Icône météo */}
      <View className="weather-summary-top relative min-h-11 flex-row items-start justify-between">
        <Text className="font-sans text-[28px] font-bold text-[#142039]">Nevers</Text>
        <View className="weather-summary-icon absolute right-0 top-1">
          <CloudSun color="#17233b" size={76} strokeWidth={1.7} />
        </View>
      </View>

      {/* Température & Condition */}
      <View className="weather-reading min-h-20">
        <View className="weather-temperature-group flex-row items-start">
          <Text className="font-weather text-[64px] font-bold leading-none text-[#142039]">18,5</Text>
          <Text className="font-weather mt-1 text-[30px] font-bold text-[#142039]">°C</Text>
        </View>
        <Text className="weather-condition mt-3 font-sans text-[18px] text-[#536b87]">Partiellement nuageux</Text>
      </View>

      {/* Extrêmes: Min & Max */}
      <View className="weather-extremes mt-4 flex-row gap-3">
        <View className="h-[77px] flex-1 justify-center rounded-[18px] border border-white/50 bg-white/45 p-4">
          <Text className="font-sans text-[12px] uppercase text-[#6b7f96]">Minimum</Text>
          <Text className="font-weather text-[20px] font-bold text-[#142039]">11 °C</Text>
        </View>
        <View className="h-[77px] flex-1 justify-center rounded-[18px] border border-white/50 bg-white/45 p-4">
          <Text className="font-sans text-[12px] uppercase text-[#6b7f96]">Maximum</Text>
          <Text className="font-weather text-[20px] font-bold text-[#142039]">21 °C</Text>
        </View>
      </View>

      {/* Métriques: Humidité, Vent, Pression */}
      <View className="weather-metrics mt-3 flex-row gap-1.5">
        <View className="h-[77px] flex-1 justify-center rounded-[18px] border border-white/50 bg-white/45 p-4">
          <Text className="font-sans text-[12px] uppercase text-[#6b7f96]">Humidité</Text>
          <Text className="font-weather text-[20px] font-bold text-[#142039]">62 %</Text>
        </View>
        <View className="h-[77px] flex-1 justify-center rounded-[18px] border border-white/50 bg-white/45 p-4">
          <Text className="font-sans text-[12px] uppercase text-[#6b7f96]">Vent</Text>
          <Text className="font-weather text-[20px] font-bold text-[#142039]">12 km/h</Text>
        </View>
        <View className="h-[77px] flex-1 justify-center rounded-[18px] border border-white/50 bg-white/45 p-4">
          <Text className="font-sans text-[12px] uppercase text-[#6b7f96]">Pression</Text>
          <Text className="font-weather text-[20px] font-bold text-[#142039]">1014 hPa</Text>
        </View>
      </View>

      {/* Footer: Dernière mise à jour */}
      <View className="weather-card-footer mt-4 flex-row justify-between">
        <Text className="font-sans text-[13px] text-[#6b7f96]">Dernière mise à jour</Text>
        <Text className="font-sans text-[13px] font-bold text-[#142039]">il y a 2 min</Text>
      </View>
    </View>
  );
}
