import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface MotionProviderProps {
  children: ReactNode;
}

function MotionProvider({ children }: MotionProviderProps) {
  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const updateScrollTrigger = () => ScrollTrigger.update();
    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;
    let refreshFrame = 0;

    function stopSmoothScroll() {
      if (!lenis) return;

      if (tickerCallback) gsap.ticker.remove(tickerCallback);
      lenis.off("scroll", updateScrollTrigger);
      lenis.destroy();
      lenis = null;
      tickerCallback = null;
      cancelAnimationFrame(refreshFrame);
      gsap.ticker.lagSmoothing(500, 33);
    }

    function startSmoothScroll() {
      if (motionPreference.matches || lenis) return;

      lenis = new Lenis({
        anchors: { offset: -64 },
        autoRaf: false,
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
      });
      lenis.on("scroll", updateScrollTrigger);

      tickerCallback = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
      refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    function handleMotionPreferenceChange() {
      if (motionPreference.matches) {
        stopSmoothScroll();
      } else {
        startSmoothScroll();
      }
    }

    startSmoothScroll();
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange
      );
      stopSmoothScroll();
    };
  }, []);

  return children;
}

export default MotionProvider;
