import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { AudioPlayer } from "@/components/audio-player";
import { Callout } from "@/components/callout";
import { KpiCalculator } from "@/components/kpi-calculator";
import { LessonFooter } from "@/components/lesson-footer";
import { Markdown } from "@/components/markdown";
import { Quiz } from "@/components/quiz";
import { getCourse, getCourseNav } from "@/lib/content";

export function generateStaticParams() {
  const course = getCourse();
  return course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ module: m.slug, lesson: l.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ module: string; lesson: string }>;
}) {
  const { module: moduleSlug, lesson: lessonSlug } = await params;
  const mod = getCourse().modules.find((m) => m.slug === moduleSlug);
  const lesson = mod?.lessons.find((l) => l.slug === lessonSlug);
  return { title: lesson ? `${lesson.title}` : "Lesson" };
}

const TYPE_LABEL = {
  overview: "Module overview",
  reading: "Lesson",
  exercise: "Practical exercise",
  quiz: "Knowledge check",
} as const;

export default async function LessonPage({
  params,
}: {
  params: Promise<{ module: string; lesson: string }>;
}) {
  const { module: moduleSlug, lesson: lessonSlug } = await params;
  const course = getCourse();
  const nav = getCourseNav();

  const mod = course.modules.find((m) => m.slug === moduleSlug);
  const lesson = mod?.lessons.find((l) => l.slug === lessonSlug);
  if (!mod || !lesson) notFound();

  const flatIdx = nav.flat.findIndex((l) => l.id === lesson.id);
  const prev = flatIdx > 0 ? nav.flat[flatIdx - 1] : null;
  const next = flatIdx < nav.flat.length - 1 ? nav.flat[flatIdx + 1] : null;
  const lessonNumber = mod.lessons.findIndex((l) => l.id === lesson.id) + 1;

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 pt-8 sm:px-8 sm:pt-10">
      {/* breadcrumb / context */}
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] font-bold uppercase tracking-[0.1em] text-zinc-400">
        <span>Module {mod.id}</span>
        <span className="h-1 w-1 rounded-full bg-zinc-300" />
        <span>{TYPE_LABEL[lesson.type]} {lesson.type === "reading" ? `${lessonNumber - 1} of ${mod.lessons.length - 3}` : ""}</span>
        <span className="hidden h-1 w-1 rounded-full bg-zinc-300 sm:block" />
        <span className="hidden items-center gap-1 normal-case tracking-normal sm:inline-flex">
          <Clock className="h-3.5 w-3.5" /> ~{mod.estimatedHours}h module
        </span>
      </div>

      <h1 className="mb-6 text-[26px] font-extrabold leading-tight tracking-tight text-zinc-950 sm:text-[32px]">
        {lesson.title}
      </h1>

      <AudioPlayer text={lesson.plainText} />

      <article>
        {lesson.blocks.map((block, i) => {
          switch (block.kind) {
            case "markdown":
              return <Markdown key={i} md={block.md} />;
            case "callout":
              return (
                <Callout key={i} type={block.type}>
                  <Markdown md={block.md} />
                </Callout>
              );
            case "quiz":
              return (
                <Quiz
                  key={i}
                  moduleId={mod.id}
                  lessonId={lesson.id}
                  questions={mod.quiz}
                />
              );
            case "kpi":
              return <KpiCalculator key={i} />;
          }
        })}
      </article>

      <LessonFooter
        lessonId={lesson.id}
        href={`/learn/${mod.slug}/${lesson.slug}`}
        prev={prev}
        next={next}
      />
    </div>
  );
}
