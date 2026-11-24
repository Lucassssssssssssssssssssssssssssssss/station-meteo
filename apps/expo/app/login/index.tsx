import { StatusBar } from "expo-status-bar";
import { useRouter } from "expo-router";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { LoginCard } from "@repo/ui";

const backgroundMobile = require("@repo/ui/assets/Background-Mobile.jpeg");

/**
 * Mobile authentication screen rendering the centered login card over the sky background.
 */
export default function LoginScreen() {
  const router = useRouter();

  const handleLogin = () => {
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
          <LoginCard
            onSubmit={handleLogin}
            onForgotPassword={() => router.push("/forgot-password")}
            onRegister={() => router.push("/register")}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}