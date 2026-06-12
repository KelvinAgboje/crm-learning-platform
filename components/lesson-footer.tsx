"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useMounted, useProgress } from "@/lib/store";
import type { NavLesson } from "@/lib/types";

interface Props {
  lessonId: string;
  href: string;
  prev: NavLesson | null;
  next: NavLesson | null;
}

export function LessonFooter({ lessonId, href, prev, next }: Props) {
  const mounted = useMounted();
  const completed = useProgress((s) => s.completed);
  const setCompleted = useProgress((s) => s.setCompleted);
  const setLastHref = useProgress((s) => s.setLastHref);
  const done = mounted && !!completed[lessonId];

  // remember the most recent lesson for "Continue learning"
  useEffect(() => setLastHref(href), [href, setLastHref]);

  return (
    <div className="mt-12 border-t border-zinc-100 pt-7">
      <button
        onClick={() => setCompleted(lessonId, !done)}
        className={`group flex w-full items-center gap-3.5 rounded-2xl border px-5 py-4 text-left transition-all duration-200 active:scale-[0.99] ${
          done
            ? "border-emerald-300 bg-emerald-50/70"
            : "border-zinc-200 bg-white hover:border-zinc-400"
        }`}
      >
        <span
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ${
            done
              ? "border-emerald-500 bg-emerald-500"
              : "border-zinc-300 bg-white group-hover:border-zinc-500"
          }`}
        >
          <Check
            className={`h-4 w-4 text-white transition-all duration-200 ${
              done ? "scale-100 opacity-100" : "scale-50 opacity-0"
            }`}
            strokeWidth={3.5}
          />
        </span>
        <span>
          <span className="block text-[15px] font-bold text-zinc-950">
            {done ? "Lesson completed" : "Mark lesson as complete"}
          </span>
          <span className="block text-[13px] text-zinc-500">
            {done
              ? "Nice work — your progress is saved on this device."
              : "Tracks your progress in the syllabus and the course bar."}
          </span>
        </span>
      </button>

      <div className="mt-5 flex items-stretch justify-between gap-3">
        {prev ? (
          <Link
            href={prev.href}
            className="group flex min-w-0 max-w-[48%] items-center gap-2.5 rounded-2xl border border-zinc-200 px-4 py-3 transition-all duration-150 hover:border-zinc-400 active:scale-[0.98]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:-translate-x-0.5" />
            <span className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wide text-zinc-400">
                Previous
              </span>
              <span className="block truncate text-[13.5px] font-semibold text-zinc-800">
                {prev.title}
              </span>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={next.href}
            onClick={() => setCompleted(lessonId, true)}
            className="group flex min-w-0 max-w-[48%] items-center gap-2.5 rounded-2xl bg-zinc-950 px-4 py-3 text-right transition-all duration-150 hover:opacity-85 active:scale-[0.98]"
          >
            <span className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wide text-zinc-400">
                Complete & continue
              </span>
              <span className="block truncate text-[13.5px] font-semibold text-white">
                {next.title}
              </span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <Link
            href="/capstone"
            onClick={() => setCompleted(lessonId, true)}
            className="group flex items-center gap-2.5 rounded-2xl bg-zinc-950 px-4 py-3 transition-all duration-150 hover:opacity-85 active:scale-[0.98]"
          >
            <span>
              <span className="block text-[11px] font-bold uppercase tracking-wide text-zinc-400">
                Course complete
              </span>
              <span className="block text-[13.5px] font-semibold text-white">
                Go to the Capstone
              </span>
            </span>
            <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform duration-150 group-hover:translate-x-0.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
