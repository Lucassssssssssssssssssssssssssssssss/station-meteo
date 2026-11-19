import "../global.css";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { Geist_400Regular } from "@expo-google-fonts/geist";
import { Nunito_700Bold } from "@expo-google-fonts/nunito";
import { SafeAreaProvider } from "react-native-safe-area-context";

/**
 * Root layout loading custom fonts, global styles, and Expo Router stack.
 */
export default function RootLayout() {
  const [fontsLoaded] = useFonts({ Geist_400Regular, Nunito_700Bold });

  if (!fontsLoaded) return null;

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}