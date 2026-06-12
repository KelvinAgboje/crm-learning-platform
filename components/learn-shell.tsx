"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Menu, X } from "lucide-react";
import { useCompletedCount } from "@/lib/store";
import type { CourseNav } from "@/lib/types";
import { Sidebar } from "./sidebar";

function TopBarProgress({ total }: { total: number }) {
  const done = useCompletedCount();
  const pct = Math.round((done / total) * 100);
  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-[13px] font-semibold text-zinc-600 md:block">
        {done} of {total} lessons completed —{" "}
        <span className="font-bold text-zinc-950">{pct}%</span>
      </span>
      <span className="text-[13px] font-bold tabular-nums text-zinc-950 md:hidden">
        {done}/{total}
      </span>
      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-zinc-100 sm:w-36">
        <div
          className="h-full rounded-full bg-emerald-500 transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function LearnShell({ nav, children }: { nav: CourseNav; children: ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  // close the mobile drawer on navigation
  useEffect(() => setDrawerOpen(false), [pathname]);

  // lock body scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <div className="min-h-dvh bg-white">
      {/* top bar */}
      <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center gap-3 border-b border-zinc-200/70 bg-white/90 px-3 backdrop-blur-md sm:px-5">
        <button
          onClick={() => setDrawerOpen(true)}
          aria-label="Open course menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition-colors hover:bg-zinc-100 active:scale-95 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 transition-opacity hover:opacity-70"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white">
            <GraduationCap className="h-4.5 w-4.5" />
          </span>
          <span className="hidden truncate text-[14.5px] font-extrabold tracking-tight text-zinc-950 sm:block">
            CRM Mastery
          </span>
        </Link>
        <div className="ml-auto">
          <TopBarProgress total={nav.totalLessons} />
        </div>
      </header>

      {/* desktop sidebar */}
      <aside className="fixed bottom-0 left-0 top-14 z-30 hidden w-[300px] border-r border-zinc-200/70 bg-white lg:block">
        <Sidebar nav={nav} />
      </aside>

      {/* mobile drawer */}
      <div
        className={`fixed inset-0 z-50 bg-zinc-950/40 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden
      />
      <aside
        className={`fixed bottom-0 left-0 top-0 z-50 w-[86%] max-w-[330px] bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          drawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Course menu"
      >
        <button
          onClick={() => setDrawerOpen(false)}
          aria-label="Close course menu"
          className="absolute right-3 top-3.5 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl text-zinc-500 transition-colors hover:bg-zinc-100 active:scale-95"
        >
          <X className="h-5 w-5" />
        </button>
        <Sidebar nav={nav} />
      </aside>

      {/* reading pane */}
      <main className="pt-14 lg:pl-[300px]">{children}</main>
    </div>
  );
}
