"use client";
import { useState } from "react";
import Link from "next/link";
import { projects, projectPath } from "@/lib/projects";

const words = (s: string) =>
  new Set(
    (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter(
      (w) =>
        w.length > 2 &&
        !"the and for how what who with from does this can that are which his"
          .split(" ")
          .includes(w),
    ),
  );
function similarity(a: string, b: string) {
  const x = words(a),
    y = words(b),
    common = [...x].filter((k) => y.has(k));
  return { common, score: common.length / Math.sqrt(x.size * y.size || 1) };
}
function Search({ rag }: { rag: boolean }) {
  const [q, set] = useState("rover camera navigation"),
    [target, edit] = useState("camera detects obstacles for rover navigation"),
    [step, go] = useState(0);
  const ranked = projects
    .map((p) => ({
      p,
      ...similarity(q, [p.title, p.summary, p.decision, ...p.stack].join(" ")),
    }))
    .sort((a, b) => b.score - a.score);
  const { score, common } = similarity(q, target),
    top = ranked[0];
  return (
    <div className="bench">
      <div>
        <h2>
          {rag ? "Find evidence before answering" : "Compare two phrases"}
        </h2>
        <p>
          Each unique term gets a binary coordinate. Cosine similarity measures
          overlap in these sparse vectors. Synonyms may score zero.
        </p>
        <label>
          {rag ? "Search the seven case studies" : "Phrase A"}
          <input
            maxLength={180}
            value={q}
            onChange={(e) => {
              set(e.target.value);
              go(0);
            }}
          />
        </label>
        {rag ? (
          <div className="choices">
            {["Retrieve", "Add context", "Compose"].map((s, i) => (
              <button key={s} aria-pressed={i === step} onClick={() => go(i)}>
                {s}
              </button>
            ))}
          </div>
        ) : (
          <label>
            Phrase B
            <input
              maxLength={180}
              value={target}
              onChange={(e) => edit(e.target.value)}
            />
          </label>
        )}
      </div>
      <section className="instrument" aria-live="polite">
        {rag ? (
          <>
            <small>0{step + 1} / Retrieval pipeline</small>
            {!top.score ? (
              <p>No shared terms. Try “fraud” or “navigation”.</p>
            ) : step === 0 ? (
              ranked.slice(0, 3).map((r) => (
                <div key={r.p.slug}>
                  <p>
                    {r.p.title} · {r.score.toFixed(3)}
                  </p>
                  <div className="meter">
                    <div style={{ width: r.score * 100 + "%" }} />
                  </div>
                </div>
              ))
            ) : step === 1 ? (
              <>
                <h3>{top.p.title}</h3>
                <p>{top.p.decision}</p>
                <small>Matched · {top.common.join(", ")}</small>
              </>
            ) : (
              <>
                <h3>Source-based answer</h3>
                <p>
                  {top.p.title} — {top.p.summary} {top.p.evidence}
                </p>
                <Link href={projectPath(top.p.slug)}>Inspect source ↗</Link>
                <p>Template synthesis using the highest-ranked record.</p>
              </>
            )}
          </>
        ) : (
          <>
            <small>Cosine similarity</small>
            <h2>{score.toFixed(3)}</h2>
            <svg
              viewBox="0 0 260 125"
              aria-label="Angle between normalized vectors"
              role="img"
            >
              <path d="M18 112 H240" stroke="#fcad63" strokeWidth="3" />
              <path
                d={
                  "M18 112 L" +
                  (18 + score * 110) +
                  " " +
                  (112 - 110 * Math.sqrt(1 - score * score))
                }
                stroke="#5eead4"
                strokeWidth="4"
              />
              <circle cx="18" cy="112" r="5" fill="white" />
            </svg>
            <p>Shared terms · {common.join(", ") || "None"}</p>
          </>
        )}
      </section>
    </div>
  );
}
function Network() {
  const [x, X] = useState(75),
    [y, Y] = useState(25),
    [threshold, T] = useState(60);
  const h = [Math.max(0, (x - y) / 100), Math.max(0, (y - x) / 100)],
    z = 8 * (h[0] + h[1]) - 4,
    score = 100 / (1 + Math.exp(-z));
  return (
    <div className="bench">
      <div>
        <h2>See how a network decides</h2>
        <p>
          This tiny hand-weighted network flags disagreement between two
          sensors. Move either signal and watch the hidden layer respond.
        </p>
        {(
          [
            ["Sensor A", x, X],
            ["Sensor B", y, Y],
            ["Decision threshold", threshold, T],
          ] as const
        ).map(([name, v, f]) => (
          <label key={name}>
            {name} · {v}%
            <input
              type="range"
              value={v}
              onChange={(e) => f(+e.target.value)}
            />
          </label>
        ))}
      </div>
      <div className="instrument">
        <small>Input → ReLU → Sigmoid</small>
        <svg
          viewBox="0 0 320 160"
          role="img"
          aria-label="Two inputs feed two hidden neurons and one output"
        >
          {[40, 120].map((a, i) => (
            <g key={a}>
              {[40, 120].map((b) => (
                <line
                  key={b}
                  x1="32"
                  x2="155"
                  y1={a}
                  y2={b}
                  stroke={a === b ? "#5eead4" : "#fb923c"}
                  strokeDasharray={a === b ? "" : "4 3"}
                />
              ))}
              <line
                x1="155"
                x2="285"
                y1={a}
                y2="80"
                stroke="#5eead4"
                strokeWidth={1 + 6 * h[i]}
              />
            </g>
          ))}
          {[x / 100, y / 100, ...h, score / 100].map((v, i) => (
            <g
              key={i}
              transform={
                "translate(" +
                [32, 32, 155, 155, 285][i] +
                "," +
                [40, 120, 40, 120, 80][i] +
                ")"
              }
            >
              <circle
                r="24"
                fill="#122535"
                stroke="#79e2db"
                strokeWidth={1 + 4 * v}
              />
              <text y="4" fill="white" textAnchor="middle" fontSize="12">
                {v.toFixed(2)}
              </text>
            </g>
          ))}
        </svg>
        <h3>
          {score.toFixed(1)}% · {score >= threshold ? "Flag" : "Pass"}
        </h3>
        <p>
          Signal gap · {Math.abs(x - y)} points. Dashed edges subtract the
          opposite signal. The score is illustrative and uncalibrated.
        </p>
      </div>
    </div>
  );
}
function Price() {
  const [values, set] = useState([1000, 250, 1000, 1, 4]);
  const [a, b, n, i, o] = values;
  return (
    <div className="bench">
      <div>
        <h2>Estimate inference spend</h2>
        <p>
          Enter your provider’s rates in USD per million tokens. Defaults are
          examples.
        </p>
        <div className="grid grid-cols-2 gap-x-4">
          {[
            "Input tokens",
            "Output tokens",
            "Requests",
            "Input rate ($)",
            "Output rate ($)",
          ].map((s, k) => (
            <label key={s}>
              {s}
              <input
                type="number"
                min="0"
                step={k < 3 ? 1 : 0.01}
                value={values[k]}
                onChange={(e) =>
                  set(
                    values.map((v, j) =>
                      j === k ? Math.min(1e9, Math.max(0, +e.target.value)) : v,
                    ),
                  )
                }
              />
            </label>
          ))}
        </div>
      </div>
      <div className="instrument">
        <small>Estimated total</small>
        <h2>${(((a * i + b * o) * n) / 1e6).toFixed(4)}</h2>
        <p>{((a + b) * n).toLocaleString("en-US")} tokens</p>
        <p>
          Input ${((a * i * n) / 1e6).toFixed(4)} · Output $
          {((b * o * n) / 1e6).toFixed(4)}
        </p>
        <p>Excludes caching, taxes and additional tools.</p>
      </div>
    </div>
  );
}
export function Experiments() {
  const [tab, select] = useState(0);
  return (
    <section className="studio blueprint mb-8">
      <div className="choices">
        {["Neural network", "Embeddings", "RAG pipeline", "Token costs"].map(
          (t, i) => (
            <button key={t} aria-pressed={tab === i} onClick={() => select(i)}>
              {t}
            </button>
          ),
        )}
      </div>
      {tab === 0 ? (
        <Network />
      ) : tab === 3 ? (
        <Price />
      ) : (
        <Search key={tab} rag={tab === 2} />
      )}
    </section>
  );
}
