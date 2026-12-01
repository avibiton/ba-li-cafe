import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Sends a Meta Pixel PageView on every client-side route change.
 * The initial load is skipped because the pixel base code in index.html
 * already sends that one.
 */
export default function PixelPageView() {
  const { pathname } = useLocation();
  const isInitialLoad = useRef(true);

  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "PageView");
    }
  }, [pathname]);

  return null;
}