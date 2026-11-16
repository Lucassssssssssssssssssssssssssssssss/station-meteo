"use client";

import { Pressable, ScrollView, Text, View } from "react-native";
import { ChevronDown, CloudSun, UserRound } from "lucide-react-native";
import { useState } from "react";

const navigationItems = ["Accueil", "Visualisation", "Stations", "Produits", "Paramètres"];

export default function Header() {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <View className="header-glass-shadow relative z-20 mx-0 mt-0 min-h-20 w-full flex-row items-center rounded-b-[20px] border border-white/60 bg-white/70 px-7.5">
      {/* Logo */}
      <Pressable
        accessibilityRole="link"
        className="min-w-32.5 flex-row items-center web:cursor-pointer"
      >
        <View className="mr-2 h-10 w-10 items-center justify-center rounded-xl bg-[#1768e5]">
          <CloudSun color="#d8ecff" size={24} strokeWidth={2.2} />
        </View>
        <Text className="font-sans text-[16px] font-bold text-[#163758]">
          Météo
        </Text>
      </Pressable>

      {/* Navigation centrale (scrollable sur mobile, centrée sur grand écran) */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mx-3 flex-1"
        contentContainerClassName="flex-grow items-center justify-center gap-1 rounded-[22px] border border-white/85 bg-[#e0efff]/75 p-1.5"
      >
        {navigationItems.map((item, index) => (
          <Pressable
            key={item}
            accessibilityRole="button"
            className={
              index === 0
                ? "rounded-[18px] bg-white px-4.5 py-2.5 shadow-[0_3px_8px_rgba(92,142,197,0.14)] web:cursor-pointer"
                : "rounded-[18px] px-4.5 py-2.5 web:cursor-pointer web:transition web:hover:bg-white/70"
            }
          >
            <Text
              className={
                index === 0
                  ? "font-sans text-[14px] font-bold text-[#1768e5]"
                  : "font-sans text-[14px] text-[#5480ae]"
              }
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Profil utilisateur */}
      <View className="relative ml-auto flex-row items-center gap-2 rounded-[22px] border border-white/85 bg-[#e0efff]/75 px-3 py-1.5">
        <View className="h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#e89d89]">
          <UserRound color="#ffffff" size={19} strokeWidth={2} />
        </View>
        <Text className="font-sans text-[16px] font-semibold text-[#17233b]">
          Thomas
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Afficher le menu du profil"
          accessibilityState={{ expanded: profileOpen }}
          className="rounded-full p-1 web:cursor-pointer web:transition web:hover:bg-white/60"
          onPress={() => setProfileOpen((open) => !open)}
        >
          <ChevronDown color="#4da8ed" size={21} strokeWidth={2.5} />
        </Pressable>

        {profileOpen && (
          <View className="header-glass-shadow absolute right-0 top-full z-30 mt-2 min-w-36 rounded-2xl border border-white/80 bg-white/85 p-2 shadow-lg">
            <Pressable
              accessibilityRole="button"
              className="rounded-xl px-3 py-2 web:cursor-pointer web:hover:bg-[#e0efff]"
            >
              <Text className="text-sm text-[#17233b]">Mon profil</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}
