import type { ReactNode } from "react";
import { LearnShell } from "@/components/learn-shell";
import { getCourseNav } from "@/lib/content";

export default function LearnLayout({ children }: { children: ReactNode }) {
  const nav = getCourseNav();
  return <LearnShell nav={nav}>{children}</LearnShell>;
}
