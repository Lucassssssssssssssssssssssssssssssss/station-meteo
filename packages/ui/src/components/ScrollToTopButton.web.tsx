"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

interface ScrollToTopButtonProps {
  onPress?: () => void;
  visible?: boolean;
}

/**
 * Floating button positioned top-center under the header to smoothly scroll back to top on web.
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
    <div className="fixed top-22 left-1/2 -translate-x-1/2 z-40 flex items-center justify-center">
      <button
        type="button"
        aria-label="Remonter en haut"
        onClick={handleClick}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/80 bg-[#087cff]/85 text-white shadow-md backdrop-blur-md transition hover:scale-110 hover:bg-[#087cff] active:scale-95"
      >
        <ArrowUp size={17} strokeWidth={2.5} />
      </button>
    </div>
  );
}
