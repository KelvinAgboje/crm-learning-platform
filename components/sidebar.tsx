"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ClipboardList,
  Compass,
  FileDown,
  FileText,
  HelpCircle,
  KeyRound,
} from "lucide-react";
import { useMounted, useProgress } from "@/lib/store";
import type { CourseNav, LessonType } from "@/lib/types";

const TYPE_ICON: Record<LessonType, typeof FileText> = {
  overview: Compass,
  reading: FileText,
  exercise: ClipboardList,
  quiz: HelpCircle,
};

function LessonCheckbox({ id }: { id: string }) {
  const mounted = useMounted();
  const completed = useProgress((s) => s.completed);
  const setCompleted = useProgress((s) => s.setCompleted);
  const done = mounted && !!completed[id];
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setCompleted(id, !done);
      }}
      aria-label={done ? "Mark lesson incomplete" : "Mark lesson complete"}
      className={`group/check relative inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200 ease-out active:scale-90 ${
        done
          ? "border-emerald-500 bg-emerald-500"
          : "border-zinc-300 bg-white hover:border-zinc-500"
      }`}
    >
      <Check
        className={`h-3 w-3 text-white transition-all duration-200 ease-out ${
          done ? "scale-100 opacity-100" : "scale-50 opacity-0"
        }`}
        strokeWidth={3.5}
      />
    </button>
  );
}

export function Sidebar({ nav }: { nav: CourseNav }) {
  const pathname = usePathname();
  const mounted = useMounted();
  const completed = useProgress((s) => s.completed);
  const resetAll = useProgress((s) => s.resetAll);

  const activeModule = nav.modules.find((m) =>
    m.lessons.some((l) => l.href === pathname)
  );
  const [open, setOpen] = useState<Record<number, boolean>>({});
  useEffect(() => {
    if (activeModule) setOpen((o) => ({ ...o, [activeModule.id]: true }));
  }, [activeModule?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const doneCount = mounted ? Object.keys(completed).length : 0;
  const pct = Math.round((doneCount / nav.totalLessons) * 100);

  return (
    <div className="flex h-full flex-col">
      {/* header / global progress */}
      <div className="border-b border-zinc-100 px-5 pb-4 pt-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400">
          Course syllabus
        </p>
        <p className="mt-1 text-[15px] font-bold leading-snug tracking-tight text-zinc-950">
          {nav.courseTitle}
        </p>
        <div className="mt-3">
          <div className="mb-1.5 flex items-baseline justify-between text-[12.5px]">
            <span className="font-semibold text-zinc-700">
              {doneCount} of {nav.totalLessons} lessons completed
            </span>
            <span className="font-bold tabular-nums text-zinc-950">{pct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
            <div
              className="h-full rounded-full bg-emerald-500 transition-[width] duration-500 ease-out"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* modules */}
      <nav className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
        {nav.modules.map((mod) => {
          const modDone = mounted
            ? mod.lessons.filter((l) => completed[l.id]).length
            : 0;
          const isOpen = open[mod.id] ?? mod.id === (activeModule?.id ?? 1);
          return (
            <div key={mod.id} className="mb-1">
              <button
                onClick={() => setOpen((o) => ({ ...o, [mod.id]: !isOpen }))}
                className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition-colors duration-150 hover:bg-zinc-100/80"
              >
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[12.5px] font-bold transition-colors ${
                    modDone === mod.lessons.length
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-zinc-100 text-zinc-600"
                  }`}
                >
                  {modDone === mod.lessons.length ? (
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  ) : (
                    mod.id
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-bold leading-tight text-zinc-900">
                    {mod.title}
                  </span>
                  <span className="block text-[11.5px] font-medium text-zinc-400">
                    {modDone}/{mod.lessons.length} lessons · {mod.estimatedHours}h
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <ul className="overflow-hidden pl-3">
                  {mod.lessons.map((lesson) => {
                    const active = pathname === lesson.href;
                    const Icon = TYPE_ICON[lesson.type];
                    const done = mounted && !!completed[lesson.id];
                    return (
                      <li key={lesson.id}>
                        <Link
                          href={lesson.href}
                          className={`group flex items-center gap-2.5 rounded-xl border-l-2 py-2 pl-3 pr-2 transition-colors duration-150 ${
                            active
                              ? "border-zinc-950 bg-zinc-100/90"
                              : "border-transparent hover:bg-zinc-100/60"
                          }`}
                        >
                          <LessonCheckbox id={lesson.id} />
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 ${active ? "text-zinc-900" : "text-zinc-400"}`}
                          />
                          <span
                            className={`min-w-0 flex-1 truncate text-[13px] leading-snug transition-colors ${
                              active
                                ? "font-bold text-zinc-950"
                                : done
                                  ? "font-medium text-zinc-400"
                                  : "font-medium text-zinc-700 group-hover:text-zinc-950"
                            }`}
                          >
                            {lesson.title}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          );
        })}
      </nav>

      {/* footer links */}
      <div className="space-y-0.5 border-t border-zinc-100 px-3 py-3">
        <Link
          href="/capstone"
          className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-semibold text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-zinc-950"
        >
          <Award className="h-4 w-4 text-zinc-400" /> Capstone project
        </Link>
        <Link
          href="/answer-key"
          className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-semibold text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-zinc-950"
        >
          <KeyRound className="h-4 w-4 text-zinc-400" /> Answer key
        </Link>
        <a
          href="/CRM_Mastery_Course.pdf"
          download
          className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-semibold text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-zinc-950"
        >
          <FileDown className="h-4 w-4 text-zinc-400" /> Download course PDF
        </a>
        <button
          onClick={() => {
            if (confirm("Reset all progress? This clears completed lessons and quiz scores.")) {
              resetAll();
            }
          }}
          className="flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-[13px] font-semibold text-zinc-400 transition-colors hover:bg-zinc-100/80 hover:text-red-600"
        >
          <BookOpen className="h-4 w-4" /> Reset progress
        </button>
      </div>
    </div>
  );
}
