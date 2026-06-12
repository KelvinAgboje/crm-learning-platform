"use client";

import Link from "next/link";
import { ArrowRight, PlayCircle, Timer, TrendingUp } from "lucide-react";
import { useMounted, useProgress } from "@/lib/store";
import type { CourseNav, NavModule } from "@/lib/types";

/** Resolve where "Continue learning" should land. */
function useContinueTarget(nav: CourseNav) {
  const mounted = useMounted();
  const completed = useProgress((s) => s.completed);
  const lastHref = useProgress((s) => s.lastHref);
  if (!mounted) return { href: nav.flat[0].href, label: "Start learning", started: false };

  const done = Object.keys(completed).length;
  if (done === 0 && !lastHref)
    return { href: nav.flat[0].href, label: "Start learning", started: false };

  const firstIncomplete = nav.flat.find((l) => !completed[l.id]);
  const last = nav.flat.find((l) => l.href === lastHref);
  // prefer the last-visited lesson if it's still incomplete, else first gap
  const target = last && !completed[last.id] ? last : (firstIncomplete ?? nav.flat[0]);
  return { href: target.href, label: "Continue learning", started: true };
}

export function HeroCta({ nav }: { nav: CourseNav }) {
  const { href, label } = useContinueTarget(nav);
  return (
    <Link
      href={href}
      className="inline-flex h-12 items-center gap-2 rounded-full bg-zinc-950 px-7 text-[15px] font-semibold tracking-[0.01em] text-white shadow-sm transition-all duration-150 hover:opacity-80 active:scale-[0.98]"
    >
      <PlayCircle className="h-5 w-5" />
      {label}
    </Link>
  );
}

export function ProgressOverview({ nav }: { nav: CourseNav }) {
  const mounted = useMounted();
  const completed = useProgress((s) => s.completed);
  const done = mounted ? Object.keys(completed).length : 0;
  const pct = Math.round((done / nav.totalLessons) * 100);

  const hoursLeft = nav.modules.reduce((sum, m) => {
    const dm = mounted ? m.lessons.filter((l) => completed[l.id]).length : 0;
    return sum + m.estimatedHours * (1 - dm / m.lessons.length);
  }, 0);

  return (
    <div className="grid gap-4 rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:p-7">
      <div>
        <div className="mb-2 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.1em] text-zinc-400">
          <TrendingUp className="h-4 w-4" /> Your progress
        </div>
        <p className="text-[17px] font-bold tracking-tight text-zinc-950">
          {done} of {nav.totalLessons} lessons completed —{" "}
          <span className="text-emerald-600">{pct}%</span>
        </p>
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-[width] duration-700 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-2xl bg-zinc-50 px-5 py-4">
        <Timer className="h-6 w-6 text-zinc-400" />
        <div>
          <p className="text-[20px] font-extrabold tabular-nums tracking-tight text-zinc-950">
            ≈ {hoursLeft.toFixed(1)}h
          </p>
          <p className="text-[12.5px] font-medium text-zinc-500">estimated time left</p>
        </div>
      </div>
    </div>
  );
}

export function ModuleProgressBar({ module: m }: { module: NavModule }) {
  const mounted = useMounted();
  const completed = useProgress((s) => s.completed);
  const done = mounted ? m.lessons.filter((l) => completed[l.id]).length : 0;
  const pct = Math.round((done / m.lessons.length) * 100);
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-[12px] font-semibold">
        <span className="text-zinc-400">
          {done}/{m.lessons.length} lessons
        </span>
        <span className={pct === 100 ? "text-emerald-600" : "text-zinc-500"}>{pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
        <div
          className="h-full rounded-full bg-emerald-500 transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function ModuleCta({ module: m }: { module: NavModule }) {
  const mounted = useMounted();
  const completed = useProgress((s) => s.completed);
  const firstIncomplete = mounted
    ? (m.lessons.find((l) => !completed[l.id]) ?? m.lessons[0])
    : m.lessons[0];
  const started = mounted && m.lessons.some((l) => completed[l.id]);
  const finished = mounted && m.lessons.every((l) => completed[l.id]);
  return (
    <span className="inline-flex items-center gap-1.5 text-[14px] font-bold text-zinc-950 transition-colors group-hover:text-emerald-700">
      {finished ? "Review module" : started ? "Continue" : "Start module"}
      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
      <span className="sr-only">{firstIncomplete.title}</span>
    </span>
  );
}
