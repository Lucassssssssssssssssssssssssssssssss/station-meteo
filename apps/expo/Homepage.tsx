import { useRef, useState, type ElementRef } from "react";
import { StatusBar } from "expo-status-bar";
import {
  Image,
  ScrollView,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  ForecastCard,
  Header,
  InteractiveWeatherMap,
  ScrollToTopButton,
  WeatherSummaryCard,
  WelcomeBanner,
} from "@repo/ui";

const backgroundMobile = require("../../packages/ui/assets/Background-Mobile.jpeg");

/**
- Homepage component assembling the mobile weather dashboard for Expo.
 */
export default function Homepage() {
  const scrollViewRef = useRef<ElementRef<typeof ScrollView>>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const scrollToTop = () => {
    scrollViewRef.current?.scrollTo({ y: 0, animated: true });
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = event.nativeEvent.contentOffset.y;
    setShowScrollTop(y > 120);
  };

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
        <View className="absolute left-0 right-0 top-0 z-30">
          <Header />
        </View>
        {/* Main scrollable view */}
        <ScrollView
          ref={scrollViewRef}
          nestedScrollEnabled
          className="flex-1"
          contentContainerClassName="gap-5 pt-[112px] pb-12"
          showsVerticalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          <WelcomeBanner />
          <WeatherSummaryCard />
          <InteractiveWeatherMap />
          <ForecastCard />
        </ScrollView>
        {/* Floating back-to-top button */}
        <ScrollToTopButton onPress={scrollToTop} visible={showScrollTop} />
      </View>
    </SafeAreaProvider>
  );
}