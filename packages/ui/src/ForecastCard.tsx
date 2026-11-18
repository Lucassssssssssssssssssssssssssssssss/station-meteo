"use client";

import { Cloud, CloudRain, CloudSun, Sun } from "lucide-react-native";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useState } from "react";

const forecast = [
  { date: "01/01", icon: Sun, temperature: "11 / 20 °C" },
  { date: "02/01", icon: CloudSun, temperature: "12 / 21 °C" },
  { date: "03/01", icon: Cloud, temperature: "13 / 22 °C" },
  { date: "04/01", icon: CloudRain, temperature: "12 / 19 °C" },
  { date: "05/01", icon: CloudSun, temperature: "11 / 18 °C" },
  { date: "06/01", icon: CloudSun, temperature: "11 / 18 °C" },
  { date: "07/01", icon: CloudSun, temperature: "11 / 18 °C" },
];

/**
 * ForecastCard component displaying 7-day weather history/forecast for mobile.
 */
export default function ForecastCard() {
  const [selectedDate, setSelectedDate] = useState<string>(forecast[0].date);

  return (
    <View
      accessibilityLabel="Dernières données enregistrées"
      className="forecast-card mx-4 rounded-[28px] border border-white/80 bg-white/80 p-5 shadow-lg md:mx-16"
    >
      {/* Section title */}
      <Text className="font-sans text-[20px] font-bold text-[#142039]">
        Dernières données enregistrées
      </Text>

      {/* Horizontal scrollable forecast list */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-4"
        contentContainerClassName="flex-row gap-3.5 md:flex-grow md:justify-between"
      >
        {forecast.map(({ date, icon: Icon, temperature }) => {
          const isSelected = selectedDate === date;
          return (
            <Pressable
              key={date}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              className={`h-[116px] w-[130px] md:w-auto md:flex-1 items-center justify-between rounded-[18px] p-4 web:cursor-pointer ${
                isSelected
                  ? "border-2 border-[#087cff] bg-white/85 shadow-sm"
                  : "border border-white/50 bg-white/45 web:hover:bg-white/60"
              }`}
              onPress={() => setSelectedDate(date)}
            >
              <Text className="font-sans text-[14px] font-semibold text-[#142039]">
                {date}
              </Text>
              <Icon color="#087cff" size={22} strokeWidth={2} />
              <Text className="font-weather text-[16px] font-bold text-[#142039]">
                {temperature}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}
