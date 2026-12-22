"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/resume";

const reply = `Hire ${profile.name} to get answers to all your questions.`;
const suggestions = ["Can he build my product?", "Does he know React?", "Is he any good?"];

/** The prompt box. Every question gets the same answer; no AI service is called. */
export default function Ask() {
  const [questions, setQuestions] = useState<{ id: number; text: string }[]>([]);
  const [draft, setDraft] = useState("");
  const last = useRef<HTMLDivElement>(null);
  const nextId = useRef(0);

  useEffect(() => {
    last.current?.scrollIntoView({ block: "nearest" });
  }, [questions]);

  function send(value: string) {
    const text = value.trim();
    if (!text) return;
    setQuestions((list) => [...list, { id: nextId.current++, text }]);
    setDraft("");
  }

  return (
    <>
      <div className="thread asked" aria-live="polite">
        {questions.map((question, index) => (
          <div key={question.id} className="turn" ref={index === questions.length - 1 ? last : undefined}>
            <p className="prompt">{question.text}</p>
            <p className="reply">{reply}</p>
            <ul className="answer-links">
              <li>
                <a href={`mailto:${profile.email}`}>Email him</a>
              </li>
              <li>
                <a href={profile.phoneHref}>Call him</a>
              </li>
              <li>
                <a href={profile.resume} download={profile.resumeFileName}>
                  Download resume
                </a>
              </li>
            </ul>
          </div>
        ))}
      </div>

      <div className="composer">
        <div className="composer-inner">
          <div className="suggestions">
            {suggestions.map((text) => (
              <button key={text} type="button" onClick={() => send(text)}>
                {text}
              </button>
            ))}
            {questions.length > 0 && (
              <button type="button" className="clear" onClick={() => setQuestions([])}>
                Clear
              </button>
            )}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              send(draft);
            }}
          >
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="Ask anything about Rahul"
              aria-label="Ask anything about Rahul"
              autoComplete="off"
              enterKeyHint="send"
              maxLength={200}
            />
            <button type="submit" aria-label="Send" disabled={!draft.trim()}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
