import "./global.css";
import { StatusBar } from "expo-status-bar";
import { View, Image } from "react-native";

const backgroundMobile = require("../../packages/ui/assets/Background-Mobile.jpeg");

export default function App() {
  return (
    <View className="flex-1 relative">
      <Image
        source={backgroundMobile}
        resizeMode="cover"
        className="absolute inset-0 w-full h-full"
        accessibilityLabel="Station météo"
      />
      <StatusBar style="light" />
    </View>
  );
}
