"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface SmoothScrollContextType {
  lenis: Lenis | null;
  scrollTo: (target: string | number | HTMLElement, options?: { offset?: number; duration?: number }) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({
  lenis: null,
  scrollTo: () => {},
});

export const useLenis = () => useContext(SmoothScrollContext);

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    gsap.registerPlugin(ScrollTrigger);

    let dispose: (() => void) | undefined;

    function syncMotionPreference() {
      dispose?.();
      dispose = undefined;

      if (motion.matches || ["lightweight","reduced motion"].includes(document.documentElement.dataset.mode||"")) {
        setLenisInstance(null);
        return;
      }

      const lenis = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 1.05,
        touchMultiplier: 1.6,
      });

      setLenisInstance(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const tickerCallback = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);

      dispose = () => {
        gsap.ticker.remove(tickerCallback);
        lenis.destroy();
      };
    }

    syncMotionPreference();
    motion.addEventListener("change", syncMotionPreference);

    return () => {
      motion.removeEventListener("change", syncMotionPreference);
      dispose?.();
    };
  }, []);

  const scrollTo: SmoothScrollContextType["scrollTo"] = (target, options) => {
    const reduced = ["lightweight","reduced motion"].includes(document.documentElement.dataset.mode||"") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenisInstance && !reduced) {
      lenisInstance.scrollTo(target, options);
      return;
    }

    const element = typeof target === "string" ? document.querySelector(target) : target;
    if (element === null) return;

    const top = typeof element === "number"
      ? element
      : element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: top + (options?.offset ?? 0),
      behavior: reduced ? "instant" : "smooth",
    });
  };

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisInstance, scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

