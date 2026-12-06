"use client";

import { useSyncExternalStore } from "react";

const query = "(pointer: coarse), (prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(query).matches;
}

export function usePointerMotionDisabled() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
