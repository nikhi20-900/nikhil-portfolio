"use client";
import { useEffect, useState } from "react";
export function Activity() {
  const [data, set] = useState<{
    start: string;
    end: string;
    total: number;
    levels: number[];
  } | null>(null);
  useEffect(() => {
    const c = new AbortController();
    fetch("/api/activity", { signal: c.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then(set)
      .catch(() => {});
    return () => c.abort();
  }, []);
  if (!data)
    return (
      <>
        <span className="activity block my-3" aria-hidden="true" />
        <span>1,004 contributions · 2026-06-21 to 2026-12-19</span>
      </>
    );
  return (
    <>
      <svg
        viewBox="0 0 390 105"
        className="my-3 w-full max-w-[500px]"
        aria-hidden="true"
      >
        {data.levels.map((l, i) => (
          <rect
            key={i}
            x={Math.floor(i / 7) * 15}
            y={(i % 7) * 15}
            width="12"
            height="12"
            rx="2"
            fill={["#424953", "#81431f", "#ba5c21", "#f47a20", "#ffb565"][l]}
          />
        ))}
      </svg>
      <span>
        {data.total.toLocaleString("en-US")} contributions · {data.start} to{" "}
        {data.end}
      </span>
    </>
  );
}
