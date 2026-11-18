import { StatusBar } from "expo-status-bar";
import { Image, ScrollView, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ForecastCard, Header, InteractiveWeatherMap, WeatherSummaryCard, WelcomeBanner } from "@repo/ui";

const backgroundMobile = require("../../packages/ui/assets/Background-Mobile.jpeg");

/**
 * Homepage component assembling the mobile weather dashboard for Expo.
 */
export default function Homepage() {
  return (
    <SafeAreaProvider>
      <View className="relative flex-1">
        {/* Mobile background landscape */}
        <Image
          source={backgroundMobile}
          resizeMode="cover"
          className="absolute inset-0 h-full w-full"
        />
        <StatusBar style="dark" />
        {/* Fixed header staying visible throughout scroll */}
        <Header />
        {/* Main scrollable view */}
        <ScrollView
          nestedScrollEnabled
          className="flex-1"
          contentContainerClassName="gap-5 pt-3 pb-12"
          showsVerticalScrollIndicator={false}
        >
          <WelcomeBanner />
          <WeatherSummaryCard />
          <InteractiveWeatherMap />
          <ForecastCard />
        </ScrollView>
      </View>
    </SafeAreaProvider>
  );
}