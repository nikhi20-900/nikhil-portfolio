"use client";
import { plan } from "@/lib/planner";
import dynamic from "next/dynamic";
const Driver = dynamic(() => import("./three/driver"), { ssr: false });
import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
} from "lucide-react";
import type { SceneName } from "./three/models";

function Investigation() {
  const [opened, setOpened] = useState<number[]>([]);
  const [verdict, decide] = useState("");
  const evidence = [
    [
      "Device",
      "Four accounts share DEV-ROOT-EMU-77, a rooted Android emulator.",
    ],
    [
      "Transfers",
      "$2,450 + $2,100 + $1,950 left the account within eight minutes.",
    ],
    [
      "Recipient",
      "All three transfers went to the same crypto merchant. Total exposure is $6,500.",
    ],
  ];
  return (
    <>
      <p className="demo-kicker">Synthetic case · CASE-1001</p>
      <h3>Would you escalate this alert?</h3>
      <p>Trace the evidence for ACC-RING-001, then make a decision.</p>
      <div className="evidence">
        {evidence.map(([title, detail], i) => (
          <div key={title}>
            <button
              aria-expanded={opened.includes(i)}
              onClick={() =>
                setOpened(
                  opened.includes(i)
                    ? opened.filter((n) => n !== i)
                    : [...opened, i],
                )
              }
            >
              <span>
                0{i + 1} &nbsp; {title}
              </span>
              <span>{opened.includes(i) ? "−" : "+"}</span>
            </button>
            {opened.includes(i) && <p>{detail}</p>}
          </div>
        ))}
      </div>
      <div className="demo-actions">
        {["Escalate for review", "Close alert"].map((v) => (
          <button
            key={v}
            aria-pressed={verdict === v}
            onClick={() => decide(v)}
          >
            {v}
          </button>
        ))}
      </div>
      <p className="result" role="status">
        {verdict
          ? (verdict.startsWith("Escalate")
              ? "Agreed. "
              : "Reconsider closing. ") +
            "The shared emulator and rapid transfers to one merchant warrant a human review. The pattern alone does not establish fraud."
          : `${opened.length} of 3 evidence panels open`}
      </p>
      <a href="https://github.com/nikhi20-900/fraud-investigation-agent/blob/main/demo/sample_cases/case_device_ring.md">
        View the original case ↗
      </a>
    </>
  );
}

function UrlReplay() {
  const [www, setWww] = useState(true),
    [slash, setSlash] = useState(false);
  const url =
    "https://" + (www ? "www." : "") + "stanford.edu" + (slash ? "/" : "");
  // Recorded Random Forest outputs from experiments/reports/url_perturbation_results.csv.
  const score = www && !slash ? 0.002062368976771498 : 1;
  return (
    <>
      <p className="demo-kicker">Recorded predictions · Random Forest</p>
      <h3>Can a slash change a prediction?</h3>
      <p>
        Compare four recorded results for one legitimate university domain. No
        URL is visited.
      </p>
      <code className="block my-5 break-all">{url}</code>
      <div className="demo-actions">
        <button aria-pressed={www} onClick={() => setWww(!www)}>
          www prefix
        </button>
        <button aria-pressed={slash} onClick={() => setSlash(!slash)}>
          Trailing slash
        </button>
      </div>
      <div role="status" className="result">
        <strong>{(score * 100).toFixed(2)}% phishing score</strong>
        <div className="my-3 h-2 rounded-full bg-slate-700">
          <div
            className="h-full rounded-full bg-orange-400"
            style={{ width: score * 100 + "%" }}
          />
        </div>
        {score > 0.5
          ? "False positive. The classifier flags a legitimate domain."
          : "The model labels this spelling legitimate. Try adding a trailing slash."}
      </div>
      <p>
        This exposes a limitation of string-based classification. These outputs
        cannot tell you whether a page is safe.
      </p>
      <a href="https://github.com/nikhi20-900/phishing-url-detection/blob/main/experiments/reports/url_perturbation_results.csv">
        Inspect the experiment ↗
      </a>
    </>
  );
}
const sample =
  "Decision: Allow SMS codes for contractors.\nAction: Maya will review the exception by Friday.\nDecision: Keep hardware keys for administrators.";
function Meeting() {
  const [notes, write] = useState(sample);
  const [records, show] = useState<string[] | null>(null);
  const [approved, approve] = useState(false);
  const conflicts = records?.some(
    (line) =>
      /^decision:/i.test(line) &&
      /\b(allow|enable|restore|permit)\b.*\bsms\b/i.test(line),
  );
  return (
    <>
      <p className="demo-kicker">Local rule-based example</p>
      <h3>Turn notes into a review queue</h3>
      <p>
        Earlier decision #06 requires hardware keys. Edit the sample using one
        “Decision:” or “Action:” per line. The full app uses Gemini. This
        example uses simple text rules.
      </p>
      <textarea
        aria-label="Meeting notes"
        value={notes}
        maxLength={1800}
        rows={6}
        onChange={(e) => {
          write(e.target.value);
          show(null);
          approve(false);
        }}
      />
      <div className="demo-actions">
        <button
          onClick={() => {
            show([
              ...new Set(
                notes
                  .split(/\n/)
                  .map((s) => s.trim())
                  .filter((s) => /^(decision|action):\s*\S/i.test(s)),
              ),
            ]);
            approve(false);
          }}
        >
          Extract notes
        </button>
        <button
          onClick={() => {
            write(sample);
            show(null);
            approve(false);
          }}
        >
          Reset
        </button>
      </div>
      {records && (
        <div className="result" role="status">
          {!records.length ? (
            "Start each line with Decision: or Action:"
          ) : (
            <>
              {records.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {conflicts && (
                <p>
                  <strong>Conflict with #06</strong> · SMS would relax the
                  hardware key requirement.
                </p>
              )}
              {approved ? (
                <p>Review recorded locally. No tasks were sent.</p>
              ) : (
                <button onClick={() => approve(true)}>
                  {conflicts ? "Flag for follow-up" : "Confirm review"}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
}

const moves = [
  ["ArrowUp", 0, -1, ArrowUp],
  ["ArrowLeft", -1, 0, ArrowLeft],
  ["ArrowDown", 0, 1, ArrowDown],
  ["ArrowRight", 1, 0, ArrowRight],
] as const;
const initialRocks = [
  10, 11, 12, 14, 19, 23, 28, 30, 31, 32, 34, 39, 43, 46, 47, 48, 50, 51, 52,
];
function Drive() {
  const [rocks, place] = useState(initialRocks),
    [edit, editing] = useState(false),
    [weather, sky] = useState("Day"),
    [astar, choose] = useState(true),
    [park, dock] = useState(false),
    [record, log] = useState([54]),
    [replay, play] = useState(-1);
  const goal = park ? 4 : 8;
  const [auto, pilot] = useState(false),
    [preview, trace] = useState(false),
    [scan, sense] = useState(false),
    [camera, toggle] = useState(false);
  const [position, set] = useState(54),
    [heading, turn] = useState(0),
    [note, say] = useState("Reach the orange beacon.");
  const a = plan(position, goal, rocks, true),
    d = plan(position, goal, rocks, false),
    selected = astar ? a : d;
  const route = selected.route,
    playing = replay >= 0,
    steps = playing ? replay : record.length - 1;
  const nextCell = playing ? record[replay + 1] : route[0];
  function reset(parking = park, map = rocks) {
    pilot(false);
    play(-1);
    log([54]);
    set(54);
    turn(0);
    trace(false);
    editing(false);
    dock(parking);
    place(map);
    say(parking ? "Park between the two rocks." : "Reach the orange beacon.");
  }
  useEffect(() => {
    if ((!auto && !playing) || nextCell === undefined) return;
    const timer = setTimeout(() => {
      turn(
        Math.atan2(
          (nextCell % 9) - (position % 9),
          Math.floor(position / 9) - Math.floor(nextCell / 9),
        ),
      );
      set(nextCell);
      if (playing) {
        const end = replay + 2 === record.length;
        play(end ? -1 : replay + 1);
        say(end ? "Replay complete." : "Replaying mission.");
      } else {
        log((prev) => [...prev, nextCell]);
        say(
          nextCell === goal
            ? park
              ? "Parked in the bay!"
              : "Beacon reached!"
            : "Following planned route.",
        );
        if (nextCell === goal) pilot(false);
      }
    }, 550);
    return () => clearTimeout(timer);
  }, [auto, playing, replay, nextCell, position, goal, park, record.length]);
  function move(key: string) {
    if (playing || edit) return;
    pilot(false);
    const direction = moves.find(([k]) => k === key);
    if (!direction || position === goal) return;
    turn(Math.atan2(direction[1], -direction[2]));
    const x = (position % 9) + direction[1],
      y = Math.floor(position / 9) + direction[2],
      next = y * 9 + x;
    if (x < 0 || x > 8 || y < 0 || y > 6 || rocks.includes(next)) {
      say("Obstacle detected. Choose another direction.");
      return;
    }
    set(next);
    log([...record, next]);
    say(
      next === goal
        ? park
          ? "Parked in the bay!"
          : "Beacon reached!"
        : "Path clear.",
    );
  }
  function changeRock(i: number) {
    if (!edit || [54, goal].includes(i)) return;
    const map = rocks.includes(i)
      ? rocks.filter((x) => x !== i)
      : [...rocks, i];
    place(map);
    trace(true);
    say(
      plan(54, goal, map, true).route.length
        ? "Map updated."
        : "Route blocked. Remove an obstacle.",
    );
  }
  return (
    <>
      <p className="demo-kicker">
        {playing ? "Replay" : auto ? "Autonomous" : "Manual"} navigation ·
        Simulated terrain
      </p>
      <h3>{park ? "Park between the rocks" : "Drive to the beacon"}</h3>
      <p>
        Drive with the arrow keys or use autopilot. Each tile represents one
        metre.
      </p>
      <div className="readouts">
        <span>
          Battery<b>{Math.max(0, 100 - steps)}%</b>
        </span>
        <span>
          Speed<b>{auto || playing ? "1.82" : "0"} m/s</b>
        </span>
        <span>
          Rocks within 2 m
          <b>
            {
              rocks.filter(
                (r) =>
                  Math.hypot(
                    (r % 9) - (position % 9),
                    Math.floor(r / 9) - Math.floor(position / 9),
                  ) <= 2,
              ).length
            }
          </b>
        </span>
      </div>
      <div className="choices">
        <button aria-pressed={camera} onClick={() => toggle(!camera)}>
          {camera ? "Hide camera" : "First-person camera"}
        </button>
        <button
          disabled={!route.length || playing || edit}
          aria-pressed={auto}
          onClick={() => {
            pilot(!auto);
            trace(true);
            say(auto ? "Autopilot paused." : "Following planned route.");
          }}
        >
          {auto ? "Pause autopilot" : "Autopilot"}
        </button>
        <button aria-pressed={preview} onClick={() => trace(!preview)}>
          Route
        </button>
        <button
          aria-pressed={scan}
          onClick={() => {
            sense(!scan);
            if (!scan) toggle(true);
          }}
        >
          LiDAR
        </button>
      </div>
      <div className="choices">
        {["Day", "Night", "Dust storm"].map((w) => (
          <button
            key={w}
            aria-pressed={weather === w}
            onClick={() => {
              sky(w);
              toggle(true);
            }}
          >
            {w}
          </button>
        ))}
      </div>
      {preview && (
        <p>
          {position !== goal && !route.length
            ? "Route blocked"
            : "Shortest path · " + route.length + " moves left"}{" "}
          · Dots show the route. Shaded cells were searched.
        </p>
      )}
      {scan && camera && (
        <p>Simulated LiDAR · Cyan points mark visible rock surfaces.</p>
      )}
      {camera && (
        <Driver
          scan={scan}
          position={position}
          heading={heading}
          rocks={rocks}
          weather={weather}
          goal={goal}
        />
      )}
      <div className="choices">
        {[a, d].map((r, i) => (
          <button
            key={i}
            aria-pressed={astar === (i === 0)}
            onClick={() => {
              choose(i === 0);
              trace(true);
            }}
          >
            {i ? "Dijkstra" : "A*"} · {r.visited.size} cells
          </button>
        ))}
      </div>
      {edit && <p>Tap a tile to add or remove a rock, then finish editing.</p>}
      <div
        className={camera ? "terrain compact-map" : "terrain"}
        tabIndex={0}
        role="group"
        aria-label="Rover map. Use arrow keys to drive."
        onKeyDown={(e) => {
          if (moves.some(([k]) => k === e.key)) {
            e.preventDefault();
            move(e.key);
          }
        }}
      >
        {Array.from({ length: 63 }, (_, i) => {
          const type =
            i === position
              ? "rover"
              : rocks.includes(i)
                ? "rock"
                : i === goal
                  ? "goal"
                  : preview && route.includes(i)
                    ? "planned"
                    : preview && selected.visited.has(i)
                      ? "searched"
                      : "";
          return (
            <span
              key={i}
              className={type}
              role={edit ? "button" : undefined}
              tabIndex={edit ? 0 : undefined}
              aria-label={
                edit ? "Tile " + (i + 1) + " " + (type || "empty") : undefined
              }
              onKeyDown={(e) => {
                if (edit && ["Enter", " "].includes(e.key)) {
                  e.preventDefault();
                  changeRock(i);
                }
              }}
              onClick={() => changeRock(i)}
            >
              {i === position ? "▣" : i === goal ? (park ? "P" : "◎") : ""}
            </span>
          );
        })}
      </div>
      <div className="demo-actions">
        {moves.map(([key, , , Icon]) => (
          <button
            disabled={edit || playing}
            aria-label={"Drive " + key.slice(5).toLowerCase()}
            key={key}
            onClick={() => move(key)}
          >
            <Icon size={18} />
          </button>
        ))}
        <button aria-label="Reset rover" onClick={() => reset()}>
          <RotateCcw size={18} />
        </button>
      </div>
      <p role="status">
        {note} · {steps} {steps === 1 ? "move" : "moves"} · Row{" "}
        {Math.floor(position / 9) + 1}, column {(position % 9) + 1}
      </p>
      <div className="choices">
        <button
          disabled={auto || playing}
          aria-pressed={edit}
          onClick={() => {
            if (!edit) reset();
            editing(!edit);
          }}
        >
          {edit ? "Finish editing" : "Edit obstacles"}
        </button>
        <button
          disabled={record.length < 2 || auto || playing}
          onClick={() => {
            set(54);
            turn(0);
            play(0);
            say("Replaying mission.");
          }}
        >
          Replay mission
        </button>
        <button
          aria-pressed={park}
          onClick={() =>
            reset(!park, park ? initialRocks : [...initialRocks, 3, 5])
          }
        >
          {park ? "Beacon mission" : "Parking challenge"}
        </button>
        <button onClick={() => reset(false, initialRocks)}>Restore map</button>
      </div>
      <small>
        Simulation only. Editing or switching missions resets the recorded
        drive. Battery drops one point per move.
      </small>
    </>
  );
}

function Scale({
  traffic,
  change,
}: {
  traffic: number;
  change: (n: number) => void;
}) {
  const replicas = Math.max(1, Math.min(5, Math.ceil(traffic / 100)));
  return (
    <>
      <p className="demo-kicker">Capacity simulation · 1–5 replicas</p>
      <h3>Handle the lunch rush</h3>
      <label>
        Traffic · {traffic} requests/sec
        <input
          className="w-full my-5 accent-orange-400"
          aria-label="Traffic"
          type="range"
          min="0"
          max="700"
          step="10"
          value={traffic}
          onChange={(e) => change(+e.target.value)}
        />
      </label>
      <div className="demo-actions">
        {[60, 350, 650].map((n, i) => (
          <button
            key={n}
            aria-pressed={n === traffic}
            onClick={() => change(n)}
          >
            {["Quiet", "Lunch rush", "Overload"][i]}
          </button>
        ))}
      </div>
      <div className="result" role="status">
        <strong>
          {replicas} active {replicas === 1 ? "replica" : "replicas"}
        </strong>
        <div className="my-3 flex gap-2">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className={
                "h-7 flex-1 rounded-sm " +
                (i < replicas ? "bg-cyan-500" : "bg-slate-700")
              }
            />
          ))}
        </div>
        {traffic > 500
          ? `${traffic - 500} requests/sec above capacity`
          : `${replicas * 100 - traffic} requests/sec spare capacity`}
      </div>
      <p>
        This simplified model assumes 100 requests/sec per replica and immediate
        scaling. The real Kubernetes lab uses CPU metrics and scaled from one
        replica to five in a k6 test.
      </p>
    </>
  );
}
export function Demo({
  name,
  traffic,
  change,
}: {
  name: SceneName;
  traffic: number;
  change: (n: number) => void;
}) {
  switch (name) {
    case "navigen":
      return <Drive />;
    case "fraud-investigation-agent":
      return <Investigation />;
    case "meeting-mind":
      return <Meeting />;
    case "phishing-url-detection":
      return <UrlReplay />;
    case "scaling-lunch-rush":
      return <Scale traffic={traffic} change={change} />;
  }
}
