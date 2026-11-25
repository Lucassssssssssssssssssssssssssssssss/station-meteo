import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { RegisterCard } from "@repo/ui";

const backgroundMobile = require("@repo/ui/assets/Background-Mobile.jpeg");

/**
 * Mobile registration screen rendering the centered sign-up card over the sky background.
 */
export default function RegisterScreen() {
  const router = useRouter();

  const handleRegister = () => {
    router.replace("/");
  };

  return (
    <View className="relative flex-1">
      {/* Mobile background landscape */}
      <Image
        source={backgroundMobile}
        resizeMode="cover"
        className="absolute inset-0 h-full w-full"
      />
      <StatusBar style="light" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="flex-grow items-center justify-center px-5 py-10"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <RegisterCard
            onSubmit={handleRegister}
            onForgotPassword={() => router.push("/forgot-password")}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}