"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

interface ScrollToTopButtonProps {
  onPress?: () => void;
  visible?: boolean;
}

/**
 * Floating button to smoothly scroll back to top on web.
 */
export default function ScrollToTopButton({
  onPress,
  visible,
}: ScrollToTopButtonProps) {
  const [internalVisible, setInternalVisible] = useState(false);

  useEffect(() => {
    if (typeof visible === "boolean") return;

    const getScrollY = () =>
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    const handleScroll = () => {
      setInternalVisible(getScrollY() > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("scroll", handleScroll);
    };
  }, [visible]);

  const isVisible = typeof visible === "boolean" ? visible : internalVisible;

  if (!isVisible) return null;

  const handleClick = () => {
    if (onPress) {
      onPress();
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <button
      type="button"
      aria-label="Remonter en haut"
      onClick={handleClick}
      className="fixed bottom-7 right-7 z-50 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/70 bg-[#087cff]/80 text-white shadow-lg backdrop-blur-md transition hover:scale-110 hover:bg-[#087cff] active:scale-95"
    >
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
  );
}
