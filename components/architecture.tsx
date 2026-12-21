"use client";
import { useEffect, useState } from "react";
import { Play, Pause, ChevronRight } from "lucide-react";
import { flows } from "@/lib/architecture";
export function Architecture({ slug }: { slug: string }) {
  const steps = flows[slug];
  const [index, set] = useState(0),
    [playing, play] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (index === steps.length - 1) play(false);
      else set(index + 1);
    }, 2400);
    return () => clearTimeout(timer);
  }, [index, playing, steps.length]);
  function select(i: number) {
    play(false);
    set(i);
  }
  const [title, detail, payload] = steps[index];
  return (
    <section id="architecture" className="arch9 blueprint scroll-mt-24">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h2 className="text-xl font-bold">System architecture</h2>
        <button
          className="guide-action"
          onClick={() => {
            if (!playing && index === steps.length - 1) set(0);
            play(!playing);
          }}
        >
          {playing ? <Pause size={15} /> : <Play size={15} />}
          {playing
            ? "Pause trace"
            : index === steps.length - 1
              ? "Replay trace"
              : "Trace example"}
        </button>
      </div>
      <div className="flow" data-playing={playing}>
        {steps.map(([label], i) => (
          <button
            key={label}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            <small>0{i + 1}</small>
            {label}
          </button>
        ))}
      </div>
      <div className="flow-detail" aria-live="polite">
        <strong>{title}</strong>
        <p>{detail}</p>
        <code>{payload}</code>
      </div>
      <div className="flex justify-between items-center mt-4 text-sm">
        <span>
          Example flow · {index + 1} of {steps.length}
        </span>
        <button
          className="guide-action"
          onClick={() => select((index + 1) % steps.length)}
        >
          {index === steps.length - 1 ? "Start over" : "Next step"}
          <ChevronRight size={14} />
        </button>
      </div>
    </section>
  );
}
