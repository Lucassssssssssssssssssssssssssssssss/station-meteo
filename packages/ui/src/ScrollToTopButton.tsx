"use client";

import { ArrowUp } from "lucide-react-native";
import { Pressable } from "react-native";

interface ScrollToTopButtonProps {
  onPress: () => void;
  visible?: boolean;
}

/**
 * Floating button to smoothly scroll back to top on mobile.
 */
export default function ScrollToTopButton({
  onPress,
  visible = true,
}: ScrollToTopButtonProps) {
  if (!visible) return null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Remonter en haut"
      onPress={onPress}
      className="absolute bottom-6 right-5 z-40 h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-[#087cff]/80 shadow-lg active:scale-90"
    >
      <ArrowUp color="#ffffff" size={20} strokeWidth={2.5} />
    </Pressable>
  );
}
