"use client";
import { useState, useEffect } from "react";
export function Preferences() {
  const [theme, setTheme] = useState("dark"),
    [mode, setMode] = useState("standard");
  useEffect(() => {
    queueMicrotask(() => {
      try {
        setTheme(localStorage.getItem("portfolio-theme") || "dark");
        setMode(localStorage.getItem("portfolio-mode") || "standard");
      } catch {}
    });
  }, []);
  return (
    <section className="studio blueprint my-6">
      <h2>Display preferences</h2>
      <div className="choices">
        {["dark", "light", "system"].map((t) => (
          <button
            key={t}
            aria-pressed={theme === t}
            onClick={() => {
              setTheme(t);
              document.documentElement.dataset.theme =
                t === "system"
                  ? matchMedia("(prefers-color-scheme: light)").matches
                    ? "light"
                    : "dark"
                  : t;
              try {
                localStorage.setItem("portfolio-theme", t);
              } catch {}
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="choices">
        {["standard", "reduced motion", "lightweight"].map((m) => (
          <button
            key={m}
            aria-pressed={mode === m}
            onClick={() => {
              setMode(m);
              document.documentElement.dataset.mode = m;
              try {
                localStorage.setItem("portfolio-mode", m);
              } catch {}
            }}
          >
            {m}
          </button>
        ))}
      </div>
      <p>
        Lightweight mode also keeps 3D previews off until you request them. Your
        device’s reduced motion setting always applies.
      </p>
    </section>
  );
}
type Recognition = {
  start: () => void;
  abort: () => void;
  onresult: (e: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void;
  onerror: () => void;
  onend: () => void;
  lang: string;
};
export function Voice({
  write,
  hi,
}: {
  hi: boolean;
  write: (s: string) => void;
}) {
  const [active, start] = useState<Recognition | null>(null),
    [note, say] = useState("");
  useEffect(() => () => active?.abort(), [active]);
  function listen() {
    const w = window as Window & {
      SpeechRecognition?: new () => Recognition;
      webkitSpeechRecognition?: new () => Recognition;
    };
    const R = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!R) {
      say("Voice unavailable in this browser. Type your question below.");
      return;
    }
    try {
      const r = new R();
      r.lang = hi ? "hi-IN" : "en-IN";
      r.onresult = (e) => {
        write(e.results[0][0].transcript.slice(0, 300));
        say("Review your question before sending.");
      };
      r.onerror = () =>
        say("Couldn’t capture speech. Check microphone access or type below.");
      r.onend = () => start(null);
      say("");
      r.start();
      start(r);
    } catch {
      say("Voice unavailable. Type your question below.");
    }
  }
  return (
    <div className="text-xs">
      <button
        type="button"
        className="underline font-semibold"
        onClick={() => (active ? active.abort() : listen())}
      >
        {active ? "Stop listening" : "Use microphone"}
      </button>{" "}
      · Browser speech services may process audio remotely.
      <span role="status"> {note}</span>
    </div>
  );
}
