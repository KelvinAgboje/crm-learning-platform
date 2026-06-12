import Link from "next/link";
import { ArrowLeft, Award, ChevronDown, KeyRound, ShieldAlert } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { getCourse } from "@/lib/content";

export const metadata = { title: "Answer Key" };

export default function AnswerKeyPage() {
  const course = getCourse();
  const { sections, outro } = course.answerKey;

  return (
    <div className="min-h-dvh bg-white">
      <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-zinc-600 transition-colors hover:text-zinc-950"
          >
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Link>
          <Link
            href="/capstone"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-zinc-600 transition-colors hover:text-zinc-950"
          >
            <Award className="h-4 w-4" /> Capstone
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-8">
        <div className="mb-3 flex items-center gap-2 text-[12.5px] font-bold uppercase tracking-[0.1em] text-zinc-400">
          <KeyRound className="h-4 w-4" /> Reference
        </div>
        <h1 className="mb-4 text-[28px] font-extrabold leading-tight tracking-tight text-zinc-950 sm:text-[34px]">
          Answer Key
        </h1>

        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/60 px-5 py-4">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p className="text-[14.5px] leading-relaxed text-zinc-700">
            <strong className="font-semibold text-zinc-900">Spoiler protection:</strong> answers
            are collapsed per module. Attempt each module&apos;s knowledge check first — the
            interactive quizzes give you the same model answers, question by question.
          </p>
        </div>

        <div className="space-y-3">
          {sections.map((s) => (
            <details
              key={s.title}
              className="group overflow-hidden rounded-2xl border border-zinc-200/90 bg-white open:shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
            >
              <summary className="flex cursor-pointer select-none items-center justify-between gap-3 px-5 py-4 text-[16px] font-bold tracking-tight text-zinc-950 transition-colors hover:bg-zinc-50 sm:px-6">
                {s.title}
                <ChevronDown className="h-4.5 w-4.5 shrink-0 text-zinc-400 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="border-t border-zinc-100 px-5 pb-5 pt-1 sm:px-6">
                <Markdown md={s.md} />
              </div>
            </details>
          ))}
        </div>

        {outro ? (
          <div className="mt-10 rounded-3xl border border-emerald-200/80 bg-emerald-50/50 px-6 py-5">
            <Markdown md={outro} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
