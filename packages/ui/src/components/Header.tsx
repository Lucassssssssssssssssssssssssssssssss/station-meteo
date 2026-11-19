"use client";

import { useState } from "react";
import { Modal, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  Activity,
  ChevronDown,
  CloudSun,
  Home,
  LogOut,
  Menu,
  Radio,
  Settings,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react-native";

const navigationItems = [
  { label: "Accueil", icon: Home },
  { label: "Visualisation", icon: Activity },
  { label: "Stations", icon: Radio },
  { label: "Produits", icon: ShoppingCart },
  { label: "Paramètres", icon: Settings },
] as const;

export default function Header() {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>("Accueil");
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <>
      <View
        style={{ paddingTop: Math.max(insets.top, 12) + 8 }}
        className="relative z-20 w-full flex-row items-center justify-between overflow-hidden rounded-b-[28px] border-b border-white/90 bg-[#eef5fc]/95 px-4 pb-3.5 md:min-h-20 md:px-7.5 md:pt-3.5"
      >
        {/* Left: Mobile hamburger button + Weather logo */}
        <View className="flex-row items-center gap-3">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ouvrir le menu de navigation"
            onPress={() => setMenuOpen(true)}
            className="h-10 w-10 items-center justify-center rounded-xl bg-[#dcebff] active:scale-95 md:hidden"
          >
            <Menu color="#5480ae" size={22} strokeWidth={2.2} />
          </Pressable>

          <Pressable
            accessibilityRole="link"
            className="flex-row items-center web:cursor-pointer"
          >
            <View className="mr-2.5 h-10 w-10 items-center justify-center rounded-xl bg-[#1677ff]">
              <CloudSun color="#d8ecff" size={23} strokeWidth={2.2} />
            </View>
            <Text className="font-sans text-[18px] font-bold text-[#172033]">
              Météo
            </Text>
          </Pressable>
        </View>

        {/* Center (Desktop only): Horizontal navigation bar */}
        <View className="hidden flex-row items-center gap-1 rounded-full border border-white/90 bg-[#e6f2ff]/80 p-1 md:flex">
          {navigationItems.map(({ label }) => {
            const isActive = activeTab === label;
            return (
              <Pressable
                key={label}
                accessibilityRole="button"
                onPress={() => setActiveTab(label)}
                className={
                  isActive
                    ? "rounded-full bg-white px-4.5 py-2 shadow-sm web:cursor-pointer"
                    : "rounded-full px-4.5 py-2 web:cursor-pointer web:transition web:hover:bg-white/70"
                }
              >
                <Text
                  className={
                    isActive
                      ? "font-sans text-[14px] font-bold text-[#1677ff]"
                      : "font-sans text-[14px] text-[#5480ae]"
                  }
                >
                  {label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Right: User profile */}
        <View className="relative flex-row items-center gap-2 rounded-full border border-white/90 bg-[#dcebff] px-2.5 py-1.5">
          <View className="h-7 w-7 items-center justify-center rounded-full border border-white bg-[#e89d89]">
            <UserRound color="#ffffff" size={16} strokeWidth={2.2} />
          </View>
          <Text className="font-sans text-[14px] font-semibold text-[#172033]">
            Thomas
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Afficher le menu du profil"
            accessibilityState={{ expanded: profileOpen }}
            className="rounded-full p-1 web:cursor-pointer web:transition web:hover:bg-white/60"
            onPress={() => setProfileOpen((open) => !open)}
          >
            <ChevronDown color="#4da8ed" size={18} strokeWidth={2.5} />
          </Pressable>

          {profileOpen && (
            <View className="absolute right-0 top-full z-30 mt-2 min-w-36 rounded-2xl border border-white/90 bg-white/95 p-2 shadow-lg">
              <Pressable
                accessibilityRole="button"
                className="rounded-xl px-3 py-2 web:cursor-pointer web:hover:bg-[#e0efff]"
              >
                <Text className="text-sm font-medium text-[#172033]">Mon profil</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>

      {/* Mobile lateral menu */}
      <Modal
        visible={menuOpen}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setMenuOpen(false)}
      >
        <View className="flex-1 items-start">
          {/* Dark backdrop to close on outside press */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Fermer le menu"
            onPress={() => setMenuOpen(false)}
            className="absolute inset-0 bg-[#0f172a]/35"
          />

          {/* Compact floating side drawer */}
          <View
            style={{ marginTop: Math.max(insets.top, 16) + 8 }}
            className="ml-3 w-[234px] self-start rounded-[24px] border border-white/70 bg-[#eef3f8]/95 p-4 shadow-2xl"
          >
            {/* Drawer header: Close button on left, weather logo on right */}
            <View className="flex-row items-center justify-between border-b border-[#172033]/10 pb-3">
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Fermer le menu"
                hitSlop={12}
                onPress={() => setMenuOpen(false)}
                className="h-9 w-9 items-center justify-center rounded-xl border border-white/80 bg-white/90 shadow-sm active:scale-95"
              >
                <X color="#172033" size={18} strokeWidth={2.2} />
              </Pressable>

              <View className="flex-row items-center gap-2">
                <Text className="font-sans text-[17px] font-bold text-[#172033]">
                  Météo
                </Text>
                <View className="h-8 w-8 items-center justify-center rounded-xl bg-[#1677ff]">
                  <CloudSun color="#ffffff" size={19} strokeWidth={2.2} />
                </View>
              </View>
            </View>

            {/* Navigation items */}
            <View className="mt-3 gap-1">
              {navigationItems.map(({ label, icon: IconComponent }) => {
                const isActive = activeTab === label;
                return (
                  <Pressable
                    key={label}
                    accessibilityRole="button"
                    onPress={() => {
                      setActiveTab(label);
                      setMenuOpen(false);
                    }}
                    className={
                      isActive
                        ? "flex-row items-center justify-between rounded-[14px] border border-[#1677ff]/20 bg-[#1677ff]/[0.13] px-3.5 py-2.5"
                        : "flex-row items-center justify-between rounded-[14px] px-3.5 py-2.5 active:bg-white/50"
                    }
                  >
                    <View className="flex-row items-center gap-3">
                      <View
                        className={
                          isActive
                            ? "h-8 w-8 items-center justify-center rounded-lg bg-[#1677ff]/15"
                            : "h-8 w-8 items-center justify-center rounded-lg bg-white/60"
                        }
                      >
                        <IconComponent
                          color={isActive ? "#1677ff" : "#66758a"}
                          size={18}
                          strokeWidth={2}
                        />
                      </View>
                      <Text
                        className={
                          isActive
                            ? "font-sans text-[15px] font-bold text-[#1677ff]"
                            : "font-sans text-[15px] font-medium text-[#172033]"
                        }
                      >
                        {label}
                      </Text>
                    </View>

                    {isActive && (
                      <View className="h-1.5 w-1.5 rounded-full bg-[#1677ff]" />
                    )}
                  </Pressable>
                );
              })}
            </View>

            {/* Divider + Logout button */}
            <View className="mt-2.5 border-t border-[#172033]/10 pt-2.5">
              <Pressable
                accessibilityRole="button"
                onPress={() => setMenuOpen(false)}
                className="flex-row items-center gap-3 rounded-[14px] px-3.5 py-2 active:bg-red-500/10"
              >
                <View className="h-8 w-8 items-center justify-center rounded-lg bg-white/60">
                  <LogOut color="#e11d48" size={18} strokeWidth={2} />
                </View>
                <Text className="font-sans text-[15px] font-medium text-[#e11d48]">
                  Se déconnecter
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}