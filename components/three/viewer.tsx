"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, RotateCw, Box, Boxes } from "lucide-react";
import type { SceneName } from "./models";
import type { mount } from "./renderer";

const descriptions = {
  navigen: "Rover concept with a scanning camera and four treaded wheels",
  "fraud-investigation-agent":
    "Synthetic graph with suspicious connections marked in red",
  "meeting-mind": "Two meeting records linked to a decision",
  "scaling-lunch-rush": "Illustrative Kubernetes replica simulation",
  "phishing-url-detection": "Illustrative scan of 18 URL features",
};
export function Viewer({
  name,
  hero = false,
}: {
  name: SceneName;
  hero?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<ReturnType<typeof mount> | null>(null);
  const options = useRef({
    course: false,
    wire: false,
    paused: false,
    angle: 0,
    load: 5,
    reduced: false,
  });
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [paused, setPaused] = useState(false);
  const [course, setCourse] = useState(false);
  const [wire, setWire] = useState(false);
  const [load, setLoad] = useState(5);
  useEffect(() => {
    const el = host.current!;
    let disposed = false,
      version = 0,
      visible = false;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const small = matchMedia("(max-width: 767px)");
    function sync() {
      const ticket = ++version;
      instance.current?.dispose();
      instance.current = null;
      setReady(false);
      if (
        !visible ||
        document.hidden ||
        (!enabled && (small.matches || motion.matches))
      )
        return;
      options.current.reduced = motion.matches;
      setReduced(motion.matches);
      import("./renderer")
        .then(({ mount }) => {
          if (disposed || ticket !== version) return;
          instance.current = mount(el, name, options.current);
          setReady(true);
        })
        .catch(() => {
          if (!disposed && ticket === version) setFallback(true);
        });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    small.addEventListener("change", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      instance.current?.dispose();
      instance.current = null;
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      small.removeEventListener("change", sync);
    };
  }, [enabled, name]);
  function rotate(by: number) {
    options.current.angle += by;
    instance.current?.refresh();
  }
  return (
    <div className={hero ? "model hero-model" : "model"}>
      <div className="model-stage" role="img" aria-label={descriptions[name]}>
        <div className="model-floor" />
        <div
          ref={host}
          className="model-art"
          style={{
            backgroundImage: ready ? "none" : `url(/projects/${name}.webp)`,
          }}
        />
        {hero && (
          <>
            <span className="sensor-label">01 / VISION</span>
            <span className="motor-label">02 / DRIVE</span>
          </>
        )}
      </div>
      <div className="model-tools">
        {ready ? (
          <>
            <button aria-label="Rotate left" onClick={() => rotate(-0.45)}>
              <RotateCcw size={16} />
            </button>
            <button aria-label="Rotate right" onClick={() => rotate(0.45)}>
              <RotateCw size={16} />
            </button>
            <button
              aria-pressed={wire}
              onClick={() => {
                options.current.wire = !wire;
                setWire(!wire);
                instance.current?.refresh();
              }}
            >
              <Box size={16} /> Wireframe
            </button>
            {!reduced && (
              <button
                aria-label={paused ? "Play motion" : "Pause motion"}
                onClick={() => {
                  options.current.paused = !paused;
                  setPaused(!paused);
                  instance.current?.refresh();
                }}
              >
                {paused ? <Play size={16} /> : <Pause size={16} />}
              </button>
            )}
          </>
        ) : fallback ? (
          <span>Static preview · WebGL unavailable</span>
        ) : (
          <button onClick={() => setEnabled(true)}>
            <Boxes size={16} /> Explore in 3D
          </button>
        )}
      </div>
      {ready && !hero && name === "navigen" && !reduced && (
        <div className="model-tools">
          <button
            aria-pressed={course}
            onClick={() => {
              options.current.course = !course;
              setCourse(!course);
              instance.current?.refresh();
            }}
          >
            {course ? "Inspect rover" : "Show simulated route"}
          </button>
        </div>
      )}
      {ready && name === "scaling-lunch-rush" && (
        <label className="flex flex-wrap items-center justify-center gap-3 pb-4 text-xs">
          Simulated replicas
          <input
            aria-label="Simulated replicas"
            type="range"
            min="1"
            max="5"
            value={load}
            onChange={(e) => {
              options.current.load = Number(e.target.value);
              setLoad(Number(e.target.value));
              instance.current?.refresh();
            }}
          />
          <output>{load} / 5</output>
        </label>
      )}
    </div>
  );
}
