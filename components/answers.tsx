"use client";
import { useEffect, useState, useRef } from "react";
import { projects } from "@/lib/projects";
import { answer } from "@/lib/guide";
import { milestones } from "@/lib/milestones";
export const hindiPrompts = [
  "निखिल कहाँ काम करते हैं?",
  "फ्रॉड एजेंट कैसे काम करता है?",
  "रोवर के बारे में बताइए",
  "निखिल से संपर्क कैसे करें?",
];
const hindi = [
  "फ्रॉड एजेंट खातों, उपकरणों और लेनदेन के बीच संबंध खोजता है। जोखिम के अंक अलग नियमों से तय होते हैं। डेमो में कृत्रिम डेटा है।",
  "NAVIGEN में रास्पबेरी पाई कैमरे की तस्वीरों से बाधाएँ पहचानता है और रास्ता चुनता है। ESP32 मोटर चलाता है। निखिल ने टीम में विज़न और नेविगेशन का नेतृत्व किया।",
  "MeetingMind बैठकों से फैसले और काम निकालता है। कोई भी काम दर्ज करने से पहले उपयोगकर्ता उसकी जाँच करता है।",
  "यह मॉडल यूआरएल की बनावट से फ़िशिंग का जोखिम आँकता है। बाहरी परीक्षण में कई सही लिंक गलत वर्गीकृत हुए।",
  "स्थानीय परीक्षण में लोड बढ़ने पर Kubernetes ने एक की जगह पाँच प्रतिकृतियाँ चलाईं।",
  "SchemeSaathi नियमों की मदद से छात्रवृत्ति की पात्रता जाँचता है। दस्तावेज़ पढ़ने की सुविधा अभी बन रही है।",
  "एलपीजी डैशबोर्ड गैस सेंसर की रीडिंग और उपकरण की स्थिति दिखाता है।",
];
export function localAnswer(
  q: string,
  previous: string | undefined,
  hi: boolean,
) {
  if (!hi) return answer(q, previous);
  const index = [
    /फ्रॉड|धोखा|fraud/i,
    /रोवर|रोबोट|navigen|rover/i,
    /बैठक|meeting/i,
    /फिशिंग|फ़िशिंग|phishing/i,
    /लोड|कुबेर|scaling/i,
    /छात्रवृत्ति|scheme/i,
    /गैस|lpg/i,
  ].findIndex((r) => r.test(q));
  const en = answer(q, previous);
  const project =
    projects[index] ||
    projects.find(
      (p) => p.slug === (/तकनीक|कोड|डेमो/.test(q) ? previous : en.slug),
    );
  if (project)
    return {
      ...answer(project.title),
      body:
        hindi[projects.indexOf(project)] +
        (/तकनीक|stack/i.test(q) ? " तकनीकें · " + project.stack.join(", ") : ""),
    };
  const body = /संपर्क|ईमेल|contact|email/i.test(q)
    ? "निखिल से संपर्क करें · nikhil142004@gmail.com"
    : /निखिल|काम|नौकरी|परिचय|intern|nikhil/i.test(q)
      ? "निखिल छेत्री बेंगलुरु में रहते हैं। वे Imaginext Innovations में एआई इंजीनियर इंटर्न हैं और एआई व रोबोटिक्स पर काम करते हैं।"
      : "इस सवाल का पक्का जवाब उपलब्ध नहीं है। किसी प्रोजेक्ट का नाम लिखें।";
  return {
    body,
    slug: undefined,
    links: [
      ["परिचय", "/recruiter"],
      ["संपर्क", "/#contact"],
    ] as [string, string][],
  };
}
type Session = {
  promptStreaming: (s: string) => ReadableStream<string>;
  destroy: () => void;
};
type Model = {
  availability: () => Promise<string>;
  create: () => Promise<Session>;
};
export function Reply({
  reply,
  latest,
  ask,
  active,
}: {
  reply: ReturnType<typeof answer>;
  latest: boolean;
  ask: (s: string) => void;
  active: boolean;
}) {
  const [summary, set] = useState(""),
    [busy, wait] = useState(false),
    [note, status] = useState(""),
    [length, show] = useState(0);
  const generation = useRef(0);
  const hi = /[ऀ-ॿ]/.test(reply.body);
  const file = reply.slug && milestones[reply.slug]?.file;
  useEffect(() => {
    if (
      !latest ||
      !active ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      ["lightweight", "reduced motion"].includes(
        document.documentElement.dataset.mode || "standard",
      )
    )
      return;
    let n = 0;
    const timer = setInterval(() => {
      n += 18;
      show(n);
      if (n >= reply.body.length) clearInterval(timer);
    }, 22);
    return () => clearInterval(timer);
  }, [reply.body, latest, active]);
  useEffect(
    () => () => {
      generation.current++;
    },
    [active, latest],
  );
  async function generate() {
    const model = (window as Window & { LanguageModel?: Model }).LanguageModel;
    const ticket = ++generation.current;
    let session: Session | undefined;
    wait(true);
    status("");
    set("");
    try {
      if (!model || (await model.availability()) !== "available") {
        status(
          "An installed browser AI model is required. The original answer is above.",
        );
        return;
      }
      const key = "portfolio-generations",
        used = Number(sessionStorage.getItem(key) || 0);
      if (used >= 5) {
        status("Five summaries used in this tab.");
        return;
      }
      sessionStorage.setItem(key, String(used + 1));
      session = await model.create();
      const reader = session
        .promptStreaming(
          "Summarize the following portfolio excerpt in one sentence in English. Preserve any caveats and do not add facts. " +
            reply.body,
        )
        .getReader();
      let text = "";
      while (ticket === generation.current && text.length < 600) {
        const part = await reader.read();
        if (part.done) break;
        text += part.value;
        set(text.slice(0, 600));
      }
    } catch {
      status("Summary unavailable. The original answer is above.");
    } finally {
      session?.destroy();
      wait(false);
    }
  }
  function speak() {
    if (!window.speechSynthesis) {
      status("Speech is unavailable in this browser.");
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(reply.body);
    u.lang = hi ? "hi-IN" : "en-IN";
    u.onerror = () => status("Speech stopped or voice unavailable.");
    speechSynthesis.speak(u);
  }
  return (
    <>
      <p lang={hi ? "hi" : "en"}>
        {latest && active && length ? reply.body.slice(0, length) : reply.body}
      </p>
      {file && (
        <a href={file} className="underline text-sm">
          Implementation ↗
        </a>
      )}
      {latest && (
        <div className="flex flex-wrap gap-3 text-xs my-3">
          <button onClick={speak}>{hi ? "सुनें" : "Read aloud"}</button>
          <button onClick={() => window.speechSynthesis?.cancel()}>
            {hi ? "रोकें" : "Stop audio"}
          </button>
          {!hi && (
            <button disabled={busy} onClick={generate}>
              {busy ? "Summarizing…" : "On-device AI summary · 5/tab"}
            </button>
          )}
        </div>
      )}
      {summary && <p>AI summary · {summary}</p>}
      {note && <small>{note}</small>}
      {latest && (
        <div className="flex gap-3 flex-wrap text-sm">
          {(hi
            ? reply.slug
              ? ["कौन सी तकनीकें हैं?", "संपर्क कैसे करें?"]
              : hindiPrompts.slice(1, 3)
            : reply.slug
              ? ["What are its limitations?", "Which stack did he use?"]
              : ["Explain NAVIGEN", "Show AI projects"]
          ).map((s) => (
            <button
              key={s}
              className="underline text-left"
              onClick={() => ask(s)}
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
