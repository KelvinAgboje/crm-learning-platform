import Link from "next/link";
import {
  Award,
  BookOpen,
  Clock,
  FileDown,
  GraduationCap,
  HelpCircle,
  KeyRound,
  Layers,
  Sparkles,
  Users,
} from "lucide-react";
import {
  HeroCta,
  ModuleCta,
  ModuleProgressBar,
  ProgressOverview,
} from "@/components/dashboard-widgets";
import { getCourse, getCourseNav } from "@/lib/content";

export default function HomePage() {
  const course = getCourse();
  const nav = getCourseNav();
  const totalQuestions = course.modules.reduce((n, m) => n + m.quiz.length, 0);

  return (
    <div className="min-h-dvh bg-white">
      {/* nav */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5 transition-opacity hover:opacity-70">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-950 text-white">
              <GraduationCap className="h-4.5 w-4.5" />
            </span>
            <span className="text-[15.5px] font-extrabold tracking-[-0.02em] text-zinc-950">
              CRM Mastery
            </span>
          </Link>
          <nav className="hidden items-center gap-7 text-[14px] font-semibold text-zinc-600 md:flex">
            <a href="#curriculum" className="transition-colors hover:text-zinc-950">
              Curriculum
            </a>
            <Link href="/capstone" className="transition-colors hover:text-zinc-950">
              Capstone
            </Link>
            <Link href="/answer-key" className="transition-colors hover:text-zinc-950">
              Answer key
            </Link>
          </nav>
          <Link
            href={nav.flat[0].href}
            className="inline-flex h-10 items-center rounded-full bg-zinc-950 px-5 text-[14px] font-semibold text-white transition-all duration-150 hover:opacity-80 active:scale-[0.98]"
          >
            Open course
          </Link>
        </div>
      </header>

      {/* hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 60% at 50% 0%, #f0fdf6 0%, rgba(255,255,255,0) 65%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 pb-14 pt-16 text-center sm:px-8 sm:pb-20 sm:pt-24">
          <span className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-4 py-1.5 text-[13px] font-semibold text-zinc-600 backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            6 modules · {course.totalHours} hours · practitioner-grade
          </span>
          <h1 className="animate-fade-up delay-anim-100 mx-auto max-w-3xl text-balance text-[40px] font-extrabold leading-[1.07] tracking-[-0.03em] text-zinc-950 sm:text-[64px]">
            {course.title}
          </h1>
          <p className="animate-fade-up delay-anim-200 mx-auto mt-5 max-w-2xl text-balance text-[17px] leading-relaxed text-zinc-500 sm:text-[19px]">
            {course.subtitle}. Built for {course.audience.toLowerCase()}.
          </p>
          <div className="animate-fade-up delay-anim-300 mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <HeroCta nav={nav} />
            <a
              href="/CRM_Mastery_Course.pdf"
              download
              className="inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-zinc-200 bg-transparent px-7 text-[15px] font-semibold text-zinc-950 transition-all duration-150 hover:border-zinc-400 hover:bg-zinc-50 active:scale-[0.98]"
            >
              <FileDown className="h-4.5 w-4.5" />
              Download PDF
            </a>
          </div>

          {/* stats */}
          <div className="animate-fade-up delay-anim-400 mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Layers, value: "6", label: "modules + capstone" },
              { icon: BookOpen, value: String(nav.totalLessons), label: "trackable lessons" },
              { icon: HelpCircle, value: String(totalQuestions), label: "quiz questions" },
              { icon: Clock, value: course.totalHours, label: "hours of content" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-zinc-200/70 bg-white px-4 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
              >
                <s.icon className="mx-auto mb-1.5 h-5 w-5 text-zinc-400" />
                <p className="text-[22px] font-extrabold tabular-nums tracking-tight text-zinc-950">
                  {s.value}
                </p>
                <p className="text-[12.5px] font-medium text-zinc-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* progress */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <ProgressOverview nav={nav} />
      </section>

      {/* curriculum */}
      <section id="curriculum" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-9 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[12px] font-bold uppercase tracking-[0.12em] text-emerald-600">
              Curriculum
            </p>
            <h2 className="text-[28px] font-extrabold tracking-[-0.02em] text-zinc-950 sm:text-[34px]">
              Six modules, strategy to execution
            </h2>
          </div>
          <p className="hidden max-w-xs text-[14px] leading-relaxed text-zinc-500 sm:block">
            Each module ends with a practical exercise and an interactive knowledge check.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {course.modules.map((mod) => {
            const navMod = nav.modules.find((m) => m.id === mod.id)!;
            return (
              <Link
                key={mod.id}
                href={navMod.lessons[0].href}
                className="group flex flex-col rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.07)] sm:p-7"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-950 text-[15px] font-extrabold text-white">
                    {mod.id}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-[12px] font-bold text-zinc-600">
                    <Clock className="h-3 w-3" /> {mod.estimatedHours}h
                  </span>
                </div>
                <h3 className="text-[19px] font-extrabold leading-snug tracking-tight text-zinc-950">
                  {mod.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-zinc-500">
                  {mod.objectives[0]}
                </p>
                <div className="mt-5 space-y-4">
                  <ModuleProgressBar module={navMod} />
                  <div className="flex items-center justify-between border-t border-zinc-100 pt-4">
                    <span className="text-[12.5px] font-semibold text-zinc-400">
                      {navMod.lessons.length - 3} sections · 1 exercise · {mod.quiz.length}
                      -question check
                    </span>
                    <ModuleCta module={navMod} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* capstone + answer key */}
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Link
            href="/capstone"
            className="group flex items-center gap-5 rounded-3xl border border-zinc-200/80 bg-zinc-950 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.18)] sm:p-7"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
              <Award className="h-6 w-6" />
            </span>
            <span className="min-w-0">
              <span className="block text-[18px] font-extrabold tracking-tight text-white">
                Capstone: {course.capstone.title}
              </span>
              <span className="mt-1 block text-[13.5px] leading-relaxed text-zinc-400">
                Assemble all six takeaway tasks into one {course.capstone.format.split(",")[0]}{" "}
                strategy document — a legitimate portfolio piece.
              </span>
            </span>
          </Link>
          <Link
            href="/answer-key"
            className="group flex items-center gap-5 rounded-3xl border border-zinc-200/80 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-[0_4px_16px_rgba(0,0,0,0.07)] sm:p-7"
          >
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-700">
              <KeyRound className="h-6 w-6" />
            </span>
            <span className="min-w-0">
              <span className="block text-[18px] font-extrabold tracking-tight text-zinc-950">
                Answer Key
              </span>
              <span className="mt-1 block text-[13.5px] leading-relaxed text-zinc-500">
                Full model answers for all {totalQuestions} knowledge-check questions and the
                worked KPI solution.
              </span>
            </span>
          </Link>
        </div>
      </section>

      {/* footer */}
      <footer className="border-t border-zinc-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-[13px] font-medium text-zinc-400 sm:px-8">
          <span className="inline-flex items-center gap-2">
            <Users className="h-4 w-4" />
            For {course.audience.toLowerCase()} · Prerequisites: {course.prerequisites.toLowerCase()}
          </span>
          <span>Progress is stored locally in your browser.</span>
        </div>
      </footer>
    </div>
  );
}
