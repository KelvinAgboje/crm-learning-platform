import Link from "next/link";
import { ArrowLeft, Award, Clock, FileDown, KeyRound } from "lucide-react";
import { AudioPlayer } from "@/components/audio-player";
import { Markdown } from "@/components/markdown";
import { getCourse } from "@/lib/content";

export const metadata = { title: "Capstone Project" };

export default function CapstonePage() {
  const course = getCourse();
  const cap = course.capstone;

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
            href="/answer-key"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-zinc-600 transition-colors hover:text-zinc-950"
          >
            <KeyRound className="h-4 w-4" /> Answer key
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-8">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] font-bold uppercase tracking-[0.1em] text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <Award className="h-4 w-4" /> Course capstone
          </span>
          <span className="h-1 w-1 rounded-full bg-zinc-300" />
          <span className="inline-flex items-center gap-1 normal-case tracking-normal">
            <Clock className="h-3.5 w-3.5" /> ~{cap.estimatedHours}h · optional
          </span>
        </div>
        <h1 className="mb-6 text-[28px] font-extrabold leading-tight tracking-tight text-zinc-950 sm:text-[34px]">
          {cap.title}
        </h1>

        <AudioPlayer text={cap.plainText} />

        {/* assembly checklist from course-data.json */}
        <div className="mb-8 rounded-3xl border border-zinc-200/80 bg-zinc-50/60 p-6 sm:p-7">
          <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.1em] text-zinc-500">
            What your document must contain
          </p>
          <ol className="space-y-3">
            {cap.components.map((c, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-[12px] font-bold text-white">
                  {i + 1}
                </span>
                <span className="text-[15px] font-medium leading-relaxed text-zinc-800">{c}</span>
              </li>
            ))}
          </ol>
          <p className="mt-5 border-t border-zinc-200/80 pt-4 text-[13.5px] font-medium text-zinc-500">
            Format: {cap.format}
          </p>
        </div>

        <article>
          <Markdown md={cap.md} />
        </article>

        <a
          href="/CRM_Mastery_Course.pdf"
          download
          className="mt-10 inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-zinc-200 px-7 text-[15px] font-semibold text-zinc-950 transition-all duration-150 hover:border-zinc-400 hover:bg-zinc-50 active:scale-[0.98]"
        >
          <FileDown className="h-4.5 w-4.5" /> Download the full course PDF
        </a>
      </div>
    </div>
  );
}
