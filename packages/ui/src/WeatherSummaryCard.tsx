"use client";

import { CloudSun } from "lucide-react-native";
import { Text, View } from "react-native";

/**
 * WeatherSummaryCard component displaying real-time weather metrics for mobile.
 */
export default function WeatherSummaryCard() {
  return (
    <View
      accessibilityRole="summary"
      className="weather-card weather-summary-card mx-4 rounded-[28px] border border-white/80 bg-white/80 p-5 shadow-lg md:mx-0"
    >
      {/* Top: Station details and weather icon */}
      <View className="flex-row items-start justify-between">
        <View>
          <Text className="font-sans text-[26px] font-bold text-[#142039]">Nevers</Text>
          <View className="mt-1 flex-row items-start">
            <Text className="font-weather text-[58px] font-bold leading-none text-[#142039]">18,5</Text>
            <Text className="font-weather mt-1 text-[26px] font-bold text-[#142039]">°C</Text>
          </View>
          <Text className="mt-2 font-sans text-[16px] text-[#536b87]">Partiellement nuageux</Text>
        </View>

        <View className="pt-1">
          <CloudSun color="#17233b" size={72} strokeWidth={1.7} />
        </View>
      </View>

      {/* Extremes: Min & Max temperatures */}
      <View className="mt-5 flex-row gap-2.5">
        <View className="flex-1 justify-center rounded-[18px] border border-white/90 bg-white/90 px-4 py-3.5 shadow-sm">
          <Text className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#6b7f96]">
            Minimum
          </Text>
          <Text className="font-weather mt-1 text-[20px] font-bold text-[#142039]">11 °C</Text>
        </View>
        <View className="flex-1 justify-center rounded-[18px] border border-white/90 bg-white/90 px-4 py-3.5 shadow-sm">
          <Text className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#6b7f96]">
            Maximum
          </Text>
          <Text className="font-weather mt-1 text-[20px] font-bold text-[#142039]">21 °C</Text>
        </View>
      </View>

      {/* Metrics: Humidity, Wind, Pressure */}
      <View className="mt-2.5 flex-row gap-2">
        <View className="flex-1 justify-center rounded-[18px] border border-white/90 bg-white/90 px-3 py-3.5 shadow-sm">
          <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-[#6b7f96]">
            Humidité
          </Text>
          <Text className="font-weather mt-1 text-[17px] font-bold text-[#142039]" numberOfLines={1}>
            62 %
          </Text>
        </View>
        <View className="flex-1 justify-center rounded-[18px] border border-white/90 bg-white/90 px-3 py-3.5 shadow-sm">
          <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-[#6b7f96]">
            Vent
          </Text>
          <Text className="font-weather mt-1 text-[17px] font-bold text-[#142039]" numberOfLines={1}>
            12 km/h
          </Text>
        </View>
        <View className="flex-1 justify-center rounded-[18px] border border-white/90 bg-white/90 px-3 py-3.5 shadow-sm">
          <Text className="font-sans text-[10px] font-semibold uppercase tracking-wider text-[#6b7f96]">
            Pression
          </Text>
          <Text className="font-weather mt-1 text-[17px] font-bold text-[#142039]" numberOfLines={1}>
            1014 hPa
          </Text>
        </View>
      </View>

      {/* Footer: Last updated timestamp */}
      <View className="mt-4 flex-row justify-between px-1">
        <Text className="font-sans text-[12px] text-[#6b7f96]">Dernière mise à jour</Text>
        <Text className="font-sans text-[12px] font-bold text-[#142039]">il y a 2 min</Text>
      </View>
    </View>
  );
}