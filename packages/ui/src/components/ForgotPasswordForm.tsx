"use client";

import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { CloudSunRain, Eye, EyeOff } from "lucide-react-native";

export interface ForgotPasswordFormProps {
  onSubmit?: (data: { email: string; newPassword: string }) => void;
  registerHref?: string;
  onRegisterPress?: () => void;
  className?: string;
}

/**
 * ForgotPasswordForm component for mobile.
 */
export default function ForgotPasswordForm({
  onSubmit,
  registerHref = "/register",
  onRegisterPress,
  className = "",
}: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const handleSubmit = () => {
    if (onSubmit) {
      onSubmit({ email, newPassword });
    } else {
      console.log("ForgotPasswordForm submit:", { email, newPassword });
    }
  };

  const handleRegisterPress = () => {
    if (onRegisterPress) {
      onRegisterPress();
    } else {
      console.log("Navigate to:", registerHref);
    }
  };

  return (
    <View
      className={`w-full max-w-[420px] rounded-[36px] border border-white/70 bg-[#ebf4fc]/85 p-8 shadow-lg ${className}`.trim()}
    >
      {/* Weather icon badge */}
      <View className="items-center">
        <View className="h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white shadow-sm">
          <CloudSunRain color="#087cff" size={28} strokeWidth={2.2} />
        </View>
      </View>

      {/* Title and subtitle */}
      <View className="mt-5 items-center">
        <Text className="text-center font-sans text-[22px] font-bold tracking-tight text-[#142039]">
          Mot de passe oublié
        </Text>
        <Text className="mt-1.5 text-center font-sans text-[13px] text-[#718198]">
          Vous avez oublié votre mot de passe ? Réinitialisez-le.
        </Text>
      </View>

      {/* Form */}
      <View className="mt-6 gap-4">
        {/* Email address field */}
        <View className="gap-1.5">
          <Text className="font-sans text-[13px] font-semibold text-[#142039]">
            Adresse e-mail
          </Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="exemple@email.com"
            placeholderTextColor="#718198"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            className="w-full rounded-[14px] border-2 border-[#087cff] bg-white px-4 py-3 font-sans text-[14px] text-[#142039]"
          />
        </View>

        {/* New password field */}
        <View className="gap-1.5">
          <Text className="font-sans text-[13px] font-semibold text-[#142039]">
            Nouveau mot de passe
          </Text>
          <View className="relative justify-center">
            <TextInput
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry={!showPassword}
              placeholder="••••••••••••"
              placeholderTextColor="#718198"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="password-new"
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              className={`w-full rounded-[14px] border py-3 pl-4 pr-11 font-sans text-[14px] text-[#142039] ${
                passwordFocused ? "border-[#087cff] bg-white" : "border-transparent bg-[#e9f1f8]"
              }`}
            />
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"
              }
              onPress={() => setShowPassword((prev) => !prev)}
              className="absolute right-3.5 items-center justify-center p-1"
            >
              {showPassword ? (
                <EyeOff color="#718198" size={18} />
              ) : (
                <Eye color="#718198" size={18} />
              )}
            </Pressable>
          </View>
        </View>

        {/* Submit button */}
        <Pressable
          accessibilityRole="button"
          onPress={handleSubmit}
          className="mt-2.5 w-full items-center justify-center rounded-2xl bg-[#087cff] px-4 py-3.5 shadow-md active:scale-[0.99] active:bg-[#1768e5]"
        >
          <Text className="font-sans text-[15px] font-semibold text-white">
            Se connecter
          </Text>
        </Pressable>

        {/* Sign-up footer link */}
        <View className="mt-4 flex-row flex-wrap items-center justify-center gap-1">
          <Text className="font-sans text-[13px] text-[#718198]">
            Vous n'avez pas encore de compte ?
          </Text>
          <Pressable accessibilityRole="link" onPress={handleRegisterPress}>
            <Text className="font-sans text-[13px] font-semibold text-[#087cff]">
              S'inscrire
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
