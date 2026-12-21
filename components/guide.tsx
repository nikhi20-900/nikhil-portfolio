"use client";
import { Reply, localAnswer, hindiPrompts } from "./answers";
import { Voice } from "./preferences";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Sparkles, ArrowUp, X, Compass } from "lucide-react";
import { answer } from "@/lib/guide";
import { profile } from "@/lib/site";

const prompts = [
  "What is Nikhil working on?",
  "Explain the fraud agent architecture",
  "What robotics experience does he have?",
  "Is he a fit for AI engineering?",
];
export function Guide() {
  const [hi, hindi] = useState(false);
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null),
    log = useRef<HTMLDivElement>(null);
  const [history, save] = useState<
    { question: string; reply: ReturnType<typeof answer> }[]
  >([]);
  const [listeningAllowed, allow] = useState(false);
  const [question, write] = useState("");
  useEffect(() => {
    dialog.current?.close();
  }, [path]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [history]);
  function submit(text: string) {
    const q = text.trim();
    if (!q) return;
    const reply = localAnswer(
      q,
      history.at(-1)?.reply.slug ?? path.split("/projects/")[1],
      hi || /[ऀ-ॿ]/.test(q),
    );
    save([...history.slice(-11), { question: q, reply }]);
    write("");
  }
  return (
    <aside className="guide print:hidden" aria-label="Portfolio tools">
      <div className="guide-dock">
        <Link className="phone-link" href="/">
          Home
        </Link>
        <Link className="phone-link" href="/#selected-work">
          Work
        </Link>
        <Link className="phone-link" href="/lab">
          Lab
        </Link>
        <Link href="/explore" aria-label="Explore portfolio tools">
          <Compass size={19} />
        </Link>
        <button
          aria-label="Ask Nikhil AI"
          onClick={() => {
            allow(true);
            dialog.current?.showModal();
          }}
        >
          <Sparkles size={16} />
          Ask Nikhil AI
        </button>
      </div>
      <dialog
        ref={dialog}
        onClose={() => {
          allow(false);
          window.speechSynthesis?.cancel();
        }}
        aria-labelledby="guide-title"
        className="guide-dialog"
        data-lenis-prevent
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="guide-sheet">
          <div className="flex items-center justify-between gap-2">
            <h2 id="guide-title" className="font-bold text-xl">
              Ask Nikhil AI
            </h2>
            <button
              className="guide-action"
              aria-label="Close assistant"
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <p className="text-xs leading-relaxed opacity-75">
            <button
              className="underline mr-2"
              onClick={() => {
                hindi(!hi);
                save([]);
                write("");
                window.speechSynthesis?.cancel();
              }}
            >
              {hi ? "English" : "हिन्दी"}
            </button>
            {hi ? "सवाल इसी टैब में रहते हैं।" : "Typed questions stay in this tab."}
          </p>
          <div className="guide-log" role="log" aria-live="polite" ref={log}>
            {!history.length ? (
              <>
                <h3 className="text-2xl font-semibold tracking-tight my-4">
                  {hi ? "आप क्या जानना चाहते हैं?" : "What would you like to know?"}
                </h3>
                {(hi ? hindiPrompts : prompts).map((p) => (
                  <button className="suggest" key={p} onClick={() => submit(p)}>
                    {p} ↗
                  </button>
                ))}
              </>
            ) : (
              history.map(({ question, reply }, i) => (
                <div key={i + question}>
                  <div className="question">{question}</div>
                  <Reply
                    reply={reply}
                    ask={submit}
                    latest={i === history.length - 1}
                    active={listeningAllowed}
                  />
                  <div className="flex flex-wrap gap-3 my-3">
                    {reply.links.map(([label, url]) => (
                      <Link
                        key={url}
                        href={url}
                        onClick={() => dialog.current?.close()}
                      >
                        {label} ↗
                      </Link>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
          {!!history.length && (
            <button
              className="text-xs text-left underline w-fit"
              onClick={() => save([])}
            >
              Clear conversation
            </button>
          )}
          {listeningAllowed && <Voice hi={hi} write={write} />}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(question);
            }}
          >
            <input
              aria-label="Ask about Nikhil"
              placeholder={
                hi ? "अपना सवाल लिखें…" : "Ask about projects or experience…"
              }
              maxLength={300}
              value={question}
              onChange={(e) => write(e.target.value)}
            />
            <button aria-label="Send question" disabled={!question.trim()}>
              <ArrowUp size={20} />
            </button>
          </form>
        </div>
      </dialog>
    </aside>
  );
}
export function Availability() {
  return (
    <a className="guide-action" href={"mailto:" + profile.email}>
      Contact Nikhil ↗
    </a>
  );
}
