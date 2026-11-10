import { StatusBar } from "expo-status-bar";
import { ImageBackground, StyleSheet, Text } from "react-native";

const backgroundMobile = require("../../packages/ui/assets/Background-Mobile.jpeg");

export default function Homepage() {
  return (
    <ImageBackground
      source={backgroundMobile}
      resizeMode="cover"
      style={styles.screen}
    >
      <StatusBar style="light" />
      <Text style={styles.title}>Accueil</Text>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { color: "#FFFFFF", fontSize: 36, fontWeight: "700" },
});
