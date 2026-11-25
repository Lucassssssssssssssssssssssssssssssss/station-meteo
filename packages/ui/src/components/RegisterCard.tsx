"use client";

import { useState } from "react";
import { CloudSun, Eye, EyeOff } from "lucide-react-native";
import {
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

export interface RegisterCardProps {
  onSubmit?: (data: {
    email: string;
    lastName: string;
    firstName: string;
    password: string;
  }) => void;
  onForgotPassword?: () => void;
  isLoading?: boolean;
  errorMessage?: string | null;
}

/**
 * Shared registration card for the mobile sign-up screen.
 */
export default function RegisterCard({
  onSubmit,
  onForgotPassword,
  isLoading = false,
  errorMessage = null,
}: RegisterCardProps) {
  const [email, setEmail] = useState("");
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<
    "email" | "lastName" | "firstName" | "password" | null
  >(null);

  const handleSubmit = () => {
    onSubmit?.({
      email: email.trim(),
      lastName: lastName.trim(),
      firstName: firstName.trim(),
      password,
    });
  };

  return (
    <View className="w-full max-w-[400px] rounded-[28px] border border-white/80 bg-[#e6f1ff]/90 px-6 py-8 shadow-xl">
      {/* Top weather app icon badge */}
      <View className="mx-auto mb-4 h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
        <CloudSun color="#087cff" size={24} strokeWidth={2.2} />
      </View>

      {/* Header text */}
      <View className="mb-6 items-center">
        <Text className="font-geist text-[26px] font-bold tracking-tight text-[#1e2532]">
          Inscription
        </Text>
        <Text className="mt-1.5 max-w-[260px] text-center font-geist text-[13px] leading-5 text-[#64748b]">
          Inscrivez-vous pour accéder à vos stations.
        </Text>
      </View>

      {/* Email field */}
      <View className="mb-3.5">
        <Text className="mb-1.5 font-geist text-[13px] font-semibold text-[#1e2532]">
          Adresse e-mail
        </Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          onFocus={() => setFocusedField("email")}
          onBlur={() => setFocusedField(null)}
          placeholder="exemple@email.com"
          placeholderTextColor="#94a3b8"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          className={`h-11 rounded-xl border bg-white/95 px-3.5 font-geist text-[14px] text-[#1e2532] ${
            focusedField === "email"
              ? "border-[1.5px] border-[#087cff]"
              : "border-white/80"
          }`}
        />
      </View>

      {/* Last name field */}
      <View className="mb-3.5">
        <Text className="mb-1.5 font-geist text-[13px] font-semibold text-[#1e2532]">
          Nom
        </Text>
        <TextInput
          value={lastName}
          onChangeText={setLastName}
          onFocus={() => setFocusedField("lastName")}
          onBlur={() => setFocusedField(null)}
          placeholder="Dupont"
          placeholderTextColor="#94a3b8"
          autoCapitalize="words"
          autoComplete="family-name"
          className={`h-11 rounded-xl border bg-white/95 px-3.5 font-geist text-[14px] text-[#1e2532] ${
            focusedField === "lastName"
              ? "border-[1.5px] border-[#087cff]"
              : "border-white/80"
          }`}
        />
      </View>

      {/* First name field */}
      <View className="mb-3.5">
        <Text className="mb-1.5 font-geist text-[13px] font-semibold text-[#1e2532]">
          Prénom
        </Text>
        <TextInput
          value={firstName}
          onChangeText={setFirstName}
          onFocus={() => setFocusedField("firstName")}
          onBlur={() => setFocusedField(null)}
          placeholder="Thomas"
          placeholderTextColor="#94a3b8"
          autoCapitalize="words"
          autoComplete="given-name"
          className={`h-11 rounded-xl border bg-white/95 px-3.5 font-geist text-[14px] text-[#1e2532] ${
            focusedField === "firstName"
              ? "border-[1.5px] border-[#087cff]"
              : "border-white/80"
          }`}
        />
      </View>

      {/* Password field */}
      <View className="mb-1">
        <Text className="mb-1.5 font-geist text-[13px] font-semibold text-[#1e2532]">
          Mot de passe
        </Text>
        <View
          className={`h-11 flex-row items-center rounded-xl border bg-white/95 pl-3.5 pr-2 ${
            focusedField === "password"
              ? "border-[1.5px] border-[#087cff]"
              : "border-white/80"
          }`}
        >
          <TextInput
            value={password}
            onChangeText={setPassword}
            onFocus={() => setFocusedField("password")}
            onBlur={() => setFocusedField(null)}
            placeholder="••••••••••••"
            placeholderTextColor="#475569"
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            className="flex-1 font-geist text-[14px] text-[#1e2532]"
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              showPassword
                ? "Masquer le mot de passe"
                : "Afficher le mot de passe"
            }
            onPress={() => setShowPassword((prev) => !prev)}
            className="p-2"
          >
            {showPassword ? (
              <EyeOff color="#64748b" size={18} strokeWidth={2} />
            ) : (
              <Eye color="#64748b" size={18} strokeWidth={2} />
            )}
          </Pressable>
        </View>

        <View className="mt-2 items-end">
          <Pressable
            accessibilityRole="button"
            onPress={onForgotPassword}
          >
            <Text className="font-geist text-[12.5px] font-medium text-[#087cff]">
              Mot de passe oublié ?
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Optional UI error banner */}
      {errorMessage ? (
        <View className="mt-3 rounded-xl bg-red-500/10 px-3 py-2">
          <Text className="text-center font-geist text-[12.5px] font-medium text-red-600">
            {errorMessage}
          </Text>
        </View>
      ) : null}

      {/* Primary submit button */}
      <Pressable
        accessibilityRole="button"
        disabled={isLoading}
        onPress={handleSubmit}
        className="mt-5 h-11 w-full items-center justify-center rounded-xl bg-[#087cff] shadow-md active:opacity-90 disabled:opacity-60"
      >
        <Text className="font-geist text-[14.5px] font-semibold text-white">
          {isLoading ? "Inscription..." : "Se connecter"}
        </Text>
      </Pressable>
    </View>
  );
}