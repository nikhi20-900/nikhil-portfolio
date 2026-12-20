"use client";

import { Component, useEffect, useState, type ReactNode } from "react";

class WebGLErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function OptionalWebGL({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 767px)");
    let supported: boolean | undefined;

    function update() {
      if (motion.matches) {
        setEnabled(false);
        return;
      }

      if (supported === undefined) {
        try {
          const context = document.createElement("canvas").getContext("webgl2");
          supported = context !== null;
          context?.getExtension("WEBGL_lose_context")?.loseContext();
        } catch {
          supported = false;
        }
      }

      setEnabled(supported);
    }

    // Give the page a chance to paint before initializing the decorative scene.
    let timer: number | undefined;
    const frame = window.requestAnimationFrame(() => {
      timer = window.setTimeout(update, 0);
    });
    motion.addEventListener("change", update);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      motion.removeEventListener("change", update);
    };
  }, []);

  return <WebGLErrorBoundary>{enabled && children}</WebGLErrorBoundary>;
}
