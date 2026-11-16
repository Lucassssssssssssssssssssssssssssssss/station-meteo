import { StatusBar } from "expo-status-bar";
import { ImageBackground, ScrollView, StyleSheet } from "react-native";
import { ForecastCard, Header, InteractiveWeatherMap, WeatherSummaryCard, WelcomeBanner } from "@repo/ui";

const backgroundMobile = require("../../packages/ui/assets/Background-Mobile.jpeg");

export default function Homepage() {
  return (
    <ImageBackground
      source={backgroundMobile}
      resizeMode="cover"
      style={styles.screen}
    >
      <StatusBar style="light" />
      <ScrollView contentContainerClassName="flex-grow gap-7.5 pb-10" showsVerticalScrollIndicator={false}>
        <Header />
        <WelcomeBanner />
        <WeatherSummaryCard />
        <InteractiveWeatherMap />
        <ForecastCard />
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: "center", alignItems: "center" },
});
