import { StatusBar } from "expo-status-bar";
import { ImageBackground, StyleSheet } from "react-native";

const backgroundMobile = require("../../packages/ui/assets/Background-Mobile.jpeg");

export default function App() {
  return (
    <ImageBackground
      source={backgroundMobile}
      resizeMode="cover"
      style={styles.container}
      accessibilityLabel="Station météo"
    >
      <StatusBar style="light" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
