"use client";

import { ArrowUp } from "lucide-react-native";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface ScrollToTopButtonProps {
  onPress?: () => void;
  visible?: boolean;
}

/**
 * Floating button positioned top-center under the header to smoothly scroll back to top on mobile.
 */
export default function ScrollToTopButton({
  onPress,
  visible = true,
}: ScrollToTopButtonProps) {
  const insets = useSafeAreaInsets();

  if (!visible) return null;

  return (
    <View
      pointerEvents="box-none"
      style={{ top: Math.max(insets.top, 12) + 80 }}
      className="absolute left-0 right-0 z-40 items-center"
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Remonter en haut"
        onPress={() => onPress?.()}
        className="h-11 w-11 items-center justify-center rounded-full border border-white/80 bg-[#087cff]/85 shadow-md active:scale-90"
      >
        <ArrowUp color="#ffffff" size={22} strokeWidth={2.5} />
      </Pressable>
    </View>
  );
}