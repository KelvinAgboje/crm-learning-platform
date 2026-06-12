"use client";

import { useState } from "react";
import { Check, CheckCircle2, Eye, RotateCcw, X } from "lucide-react";
import { useMounted, useProgress } from "@/lib/store";
import type { QuizQuestion } from "@/lib/types";

interface QuizProps {
  moduleId: number;
  lessonId: string;
  questions: QuizQuestion[];
}

export function Quiz({ moduleId, lessonId, questions }: QuizProps) {
  const mounted = useMounted();
  const verdicts = useProgress((s) => s.verdicts);
  const setVerdict = useProgress((s) => s.setVerdict);
  const clearQuiz = useProgress((s) => s.clearQuiz);
  const setCompleted = useProgress((s) => s.setCompleted);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [drafts, setDrafts] = useState<Record<number, string>>({});

  const keyOf = (i: number) => `m${moduleId}q${i}`;
  const graded = mounted
    ? questions.filter((_, i) => verdicts[keyOf(i)] !== undefined).length
    : 0;
  const correct = mounted
    ? questions.filter((_, i) => verdicts[keyOf(i)] === "correct").length
    : 0;
  const allGraded = graded === questions.length;

  const grade = (i: number, v: "correct" | "incorrect") => {
    setVerdict(keyOf(i), v);
    const done = questions.every(
      (_, j) => j === i || verdicts[keyOf(j)] !== undefined
    );
    if (done) setCompleted(lessonId, true);
  };

  const retake = () => {
    clearQuiz(moduleId, questions.length);
    setRevealed({});
    setDrafts({});
  };

  return (
    <div className="my-6 space-y-5">
      <p className="text-[15px] leading-relaxed text-zinc-600">
        Answer each question in your own words first — then reveal the model answer and grade
        yourself honestly. The lesson is marked complete once every question is graded.
      </p>

      {questions.map((q, i) => {
        const verdict = mounted ? verdicts[keyOf(i)] : undefined;
        const isOpen = revealed[i] || verdict !== undefined;
        return (
          <div
            key={i}
            className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
              verdict === "correct"
                ? "border-emerald-300 bg-emerald-50/40"
                : verdict === "incorrect"
                  ? "border-red-300 bg-red-50/40"
                  : "border-zinc-200/90 bg-white"
            }`}
          >
            <div className="px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold transition-colors duration-300 ${
                    verdict === "correct"
                      ? "bg-emerald-600 text-white"
                      : verdict === "incorrect"
                        ? "bg-red-500 text-white"
                        : "bg-zinc-900 text-white"
                  }`}
                >
                  {verdict === "correct" ? (
                    <Check className="h-4 w-4" strokeWidth={3} />
                  ) : verdict === "incorrect" ? (
                    <X className="h-4 w-4" strokeWidth={3} />
                  ) : (
                    i + 1
                  )}
                </span>
                <p className="text-[15.5px] font-semibold leading-relaxed text-zinc-900">
                  {q.question}
                </p>
              </div>

              {!isOpen && (
                <div className="mt-4 space-y-3 pl-10">
                  <textarea
                    value={drafts[i] ?? ""}
                    onChange={(e) => setDrafts((d) => ({ ...d, [i]: e.target.value }))}
                    placeholder="Type your answer (optional)…"
                    rows={3}
                    className="w-full resize-y rounded-xl border border-zinc-200 bg-zinc-50/50 px-3.5 py-2.5 text-[15px] leading-relaxed text-zinc-800 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white"
                  />
                  <button
                    onClick={() => setRevealed((r) => ({ ...r, [i]: true }))}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-zinc-950 px-5 text-[14px] font-semibold text-white transition-all duration-150 hover:opacity-80 active:scale-[0.97]"
                  >
                    <Eye className="h-4 w-4" />
                    Reveal model answer
                  </button>
                </div>
              )}

              {isOpen && (
                <div className="animate-fade-up mt-4 space-y-4 pl-10">
                  {drafts[i]?.trim() ? (
                    <div className="rounded-xl border border-zinc-200 bg-zinc-50/60 px-4 py-3">
                      <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.08em] text-zinc-400">
                        Your answer
                      </p>
                      <p className="whitespace-pre-wrap text-[14.5px] leading-relaxed text-zinc-700">
                        {drafts[i]}
                      </p>
                    </div>
                  ) : null}
                  <div className="rounded-xl border border-indigo-200/70 bg-indigo-50/50 px-4 py-3">
                    <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.08em] text-indigo-500">
                      Model answer
                    </p>
                    <p className="text-[14.5px] leading-relaxed text-zinc-800">{q.answer}</p>
                  </div>

                  {verdict === undefined ? (
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[14px] font-medium text-zinc-500">
                        How did you do?
                      </span>
                      <button
                        onClick={() => grade(i, "correct")}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-4 text-[14px] font-semibold text-emerald-700 transition-all duration-150 hover:bg-emerald-100 active:scale-[0.97]"
                      >
                        <Check className="h-4 w-4" strokeWidth={2.5} /> Got it right
                      </button>
                      <button
                        onClick={() => grade(i, "incorrect")}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-red-300 bg-red-50 px-4 text-[14px] font-semibold text-red-600 transition-all duration-150 hover:bg-red-100 active:scale-[0.97]"
                      >
                        <X className="h-4 w-4" strokeWidth={2.5} /> Not quite
                      </button>
                    </div>
                  ) : (
                    <p
                      className={`text-[14px] font-semibold ${
                        verdict === "correct" ? "text-emerald-700" : "text-red-600"
                      }`}
                    >
                      {verdict === "correct"
                        ? "Nice — marked correct."
                        : "Marked for review — worth re-reading this module's section."}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}

      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-5 py-4 transition-colors duration-300 ${
          allGraded ? "border-emerald-300 bg-emerald-50/60" : "border-zinc-200/90 bg-zinc-50/60"
        }`}
      >
        <div className="flex items-center gap-2.5">
          {allGraded && <CheckCircle2 className="h-5 w-5 text-emerald-600" />}
          <p className="text-[15px] font-semibold text-zinc-800">
            {allGraded
              ? `Knowledge check complete — ${correct} of ${questions.length} correct`
              : `${graded} of ${questions.length} questions graded`}
          </p>
        </div>
        {graded > 0 && (
          <button
            onClick={retake}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 text-[13px] font-semibold text-zinc-600 transition-all duration-150 hover:border-zinc-400 hover:text-zinc-950 active:scale-[0.97]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Retake
          </button>
        )}
      </div>
    </div>
  );
}
