import Homepage from './Homepage';
import './global.css';
import { useFonts } from "expo-font";
import { Geist_400Regular } from "@expo-google-fonts/geist";
import { Nunito_700Bold } from "@expo-google-fonts/nunito";

/**
 * Main application entry point loading custom fonts and rendering Homepage.
 */
export default function App() {
  const [fontsLoaded] = useFonts({ Geist_400Regular, Nunito_700Bold });

  if (!fontsLoaded) return null;

  return <Homepage />;
}
