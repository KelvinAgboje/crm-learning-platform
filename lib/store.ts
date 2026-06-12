"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Verdict = "correct" | "incorrect";

interface ProgressState {
  /** lesson id (`module-slug/lesson-slug`) -> completed */
  completed: Record<string, boolean>;
  /** quiz self-grade verdicts, keyed `m{moduleId}q{index}` */
  verdicts: Record<string, Verdict>;
  /** last visited lesson href, for "Continue learning" */
  lastHref: string | null;
  setCompleted: (id: string, value: boolean) => void;
  setVerdict: (key: string, value: Verdict) => void;
  clearQuiz: (moduleId: number, count: number) => void;
  setLastHref: (href: string) => void;
  resetAll: () => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      completed: {},
      verdicts: {},
      lastHref: null,
      setCompleted: (id, value) =>
        set((s) => {
          const completed = { ...s.completed };
          if (value) completed[id] = true;
          else delete completed[id];
          return { completed };
        }),
      setVerdict: (key, value) =>
        set((s) => ({ verdicts: { ...s.verdicts, [key]: value } })),
      clearQuiz: (moduleId, count) =>
        set((s) => {
          const verdicts = { ...s.verdicts };
          for (let i = 0; i < count; i++) delete verdicts[`m${moduleId}q${i}`];
          return { verdicts };
        }),
      setLastHref: (href) => set({ lastHref: href }),
      resetAll: () => set({ completed: {}, verdicts: {}, lastHref: null }),
    }),
    { name: "crm-mastery-progress" }
  )
);

/**
 * Gate dynamic, localStorage-backed values behind client mount so the
 * server-rendered HTML (always zero-state) never mismatches on hydration.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

export function useCompletedCount(): number {
  const completed = useProgress((s) => s.completed);
  const mounted = useMounted();
  return mounted ? Object.keys(completed).length : 0;
}
