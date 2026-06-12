import fs from "fs";
import path from "path";
import courseJson from "@/content/course-data.json";
import type {
  Block,
  CalloutType,
  Course,
  CourseModule,
  CourseNav,
  Lesson,
  LessonType,
  NavLesson,
} from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

/* ------------------------------------------------------------------ */
/* helpers                                                             */
/* ------------------------------------------------------------------ */

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .split("-")
    .slice(0, 8)
    .join("-");
}

const LABEL_RE = /^\*\*\[(.+?)\]\*\*\s*$/;

function calloutFromLabel(label: string): CalloutType {
  const L = label.toUpperCase();
  if (L.includes("OBJECTIVE")) return "objectives";
  if (L.startsWith("INSIDE")) return "inside";
  if (L.includes("TAKEAWAY")) return "takeaway";
  if (L.includes("WARNING")) return "warning";
  if (L.includes("EXERCISE")) return "exercise";
  return "example";
}

/** Strip markdown down to clean, speakable prose for the TTS engine. */
export function stripMarkdown(md: string): string {
  const out: string[] = [];
  for (const raw of md.split(/\r?\n/)) {
    let line = raw.trim();
    if (!line) continue;
    // table separator rows: |---|---|
    if (/^\|?[\s\-:|]+\|?$/.test(line) && line.includes("-")) continue;
    // table rows -> "cell, cell, cell."
    if (line.startsWith("|")) {
      const cells = line
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      line = cells.join(", ") + ".";
    }
    line = line
      .replace(/^#{1,6}\s+/, "")
      .replace(/^>\s+/, "")
      .replace(/^(\d+)\.\s+/, "")
      .replace(/^[-*+]\s+/, "")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/[*_`]+/g, "")
      .replace(/₦/g, " naira ")
      .replace(/×/g, " times ")
      .replace(/÷/g, " divided by ")
      .replace(/→/g, " to ")
      .replace(/≈/g, " approximately ")
      .replace(/≥/g, " at least ")
      .replace(/≤/g, " at most ")
      .replace(/\s+/g, " ")
      .trim();
    if (!line) continue;
    if (!/[.!?:;]$/.test(line)) line += ".";
    out.push(line);
  }
  return out.join(" ");
}

const CALLOUT_SPOKEN: Record<CalloutType, string> = {
  objectives: "Learning objectives.",
  example: "Real-world example.",
  inside: "Inside the CRM — how it's done.",
  exercise: "Practical exercise.",
  takeaway: "Takeaway task.",
  warning: "A warning.",
};

function lessonPlainText(title: string, blocks: Block[], quizCount: number): string {
  const parts: string[] = [`${title}.`];
  for (const b of blocks) {
    if (b.kind === "markdown") parts.push(stripMarkdown(b.md));
    else if (b.kind === "callout") parts.push(CALLOUT_SPOKEN[b.type], stripMarkdown(b.md));
    else if (b.kind === "quiz")
      parts.push(
        `This knowledge check has ${quizCount} questions. Work through each one in the interactive quiz below, then reveal the model answer and grade yourself.`
      );
    else if (b.kind === "kpi")
      parts.push(
        "Use the interactive KPI calculator below to work through the exercise, then check your results against the worked solution."
      );
  }
  return parts.join(" ");
}

/* ------------------------------------------------------------------ */
/* module markdown -> lessons                                          */
/* ------------------------------------------------------------------ */

type JsonModule = (typeof courseJson)["modules"][number];

interface DraftLesson {
  title: string;
  type: LessonType;
  blocks: Block[];
}

function parseModuleLessons(raw: string, mod: JsonModule): Lesson[] {
  let lines = raw.split(/\r?\n/);

  // Module 6 also contains the Capstone + Answer Key — cut them off here;
  // they are parsed separately into their own pages.
  const capIdx = lines.findIndex((l) => /^Capstone Project\s/.test(l));
  if (capIdx !== -1) lines = lines.slice(0, capIdx);

  const drafts: DraftLesson[] = [];
  let current: DraftLesson = { title: "Overview & Objectives", type: "overview", blocks: [] };
  let buf: string[] = [];
  let bufCallout: CalloutType | null = null;
  let skipping = false; // inside raw [KNOWLEDGE CHECK] text (replaced by interactive quiz)

  const flushBuf = () => {
    const md = buf.join("\n").trim();
    if (md) {
      current.blocks.push(
        bufCallout ? { kind: "callout", type: bufCallout, md } : { kind: "markdown", md }
      );
    }
    buf = [];
    bufCallout = null;
  };
  const pushLesson = () => {
    flushBuf();
    if (current.blocks.length > 0) drafts.push(current);
  };

  for (const line of lines) {
    if (/^Module \d+\s/.test(line)) continue; // meta line; data comes from JSON
    if (/^#\s/.test(line)) continue; // module H1; title comes from JSON

    const h2 = line.match(/^##\s+(.+)/);
    if (h2) {
      skipping = false;
      pushLesson();
      current = { title: h2[1].trim(), type: "reading", blocks: [] };
      continue;
    }

    const label = line.match(LABEL_RE);
    if (label) {
      skipping = false;
      const L = label[1].toUpperCase();
      if (L.includes("KNOWLEDGE")) {
        pushLesson();
        current = { title: "Knowledge Check", type: "quiz", blocks: [{ kind: "quiz" }] };
        skipping = true; // raw question text is replaced by the quiz component
        continue;
      }
      if (L.includes("PRACTICAL")) {
        pushLesson();
        current = {
          title: mod.exercise ? `Exercise: ${mod.exercise.title}` : "Practical Exercise",
          type: "exercise",
          blocks: [],
        };
        bufCallout = "exercise";
        continue;
      }
      flushBuf();
      bufCallout = calloutFromLabel(label[1]);
      continue;
    }

    if (skipping) continue;
    buf.push(line);
  }
  pushLesson();

  // Module 4's exercise is the KPI Calculation Workshop — embed the calculator.
  if (mod.id === 4) {
    const ex = drafts.find((l) => l.type === "exercise");
    if (ex) ex.blocks.push({ kind: "kpi" });
  }

  const seen = new Set<string>();
  return drafts.map((d) => {
    let slug =
      d.type === "overview" ? "overview" :
      d.type === "exercise" ? "exercise" :
      d.type === "quiz" ? "knowledge-check" :
      slugify(d.title);
    while (seen.has(slug)) slug = `${slug}-2`;
    seen.add(slug);
    return {
      id: `${mod.slug}/${slug}`,
      slug,
      title: d.title,
      type: d.type,
      blocks: d.blocks,
      plainText: lessonPlainText(d.title, d.blocks, mod.quiz.length),
    };
  });
}

/* ------------------------------------------------------------------ */
/* capstone + answer key (tail of module 6's file)                     */
/* ------------------------------------------------------------------ */

function parseCapstoneAndAnswerKey(raw: string) {
  const lines = raw.split(/\r?\n/);
  const capIdx = lines.findIndex((l) => /^Capstone Project\s/.test(l));
  const tail = lines.slice(capIdx);
  const akIdx = tail.findIndex((l) => /^##\s+Answer Key/.test(l));

  const capstoneLines = tail
    .slice(0, akIdx)
    .filter((l) => !/^Capstone Project\s/.test(l) && !/^#\s/.test(l));
  const capstoneMd = capstoneLines.join("\n").trim();

  const akLines = tail.slice(akIdx + 1);
  const sections: { title: string; md: string }[] = [];
  let outroLines: string[] = [];
  let cur: { title: string; md: string[] } | null = null;
  let inOutro = false;
  for (const line of akLines) {
    if (/^---\s*$/.test(line)) {
      inOutro = true;
      continue;
    }
    if (inOutro) {
      outroLines.push(line);
      continue;
    }
    const h3 = line.match(/^###\s+(.+)/);
    if (h3) {
      if (cur) sections.push({ title: cur.title, md: cur.md.join("\n").trim() });
      cur = { title: h3[1].trim(), md: [] };
      continue;
    }
    if (cur) cur.md.push(line);
  }
  if (cur) sections.push({ title: cur.title, md: cur.md.join("\n").trim() });

  return {
    capstoneMd,
    answerKey: { sections, outro: outroLines.join("\n").trim() },
  };
}

/* ------------------------------------------------------------------ */
/* course assembly                                                     */
/* ------------------------------------------------------------------ */

let cached: Course | null = null;

export function getCourse(): Course {
  if (cached) return cached;

  const modules: CourseModule[] = courseJson.modules.map((mod) => {
    const raw = fs.readFileSync(path.join(CONTENT_DIR, mod.contentFile), "utf8");
    return {
      id: mod.id,
      slug: mod.slug,
      title: mod.title,
      estimatedHours: mod.estimatedHours,
      objectives: mod.objectives,
      sections: mod.sections,
      quiz: mod.quiz,
      exerciseTitle: mod.exercise?.title ?? null,
      lessons: parseModuleLessons(raw, mod),
    };
  });

  const m6raw = fs.readFileSync(
    path.join(CONTENT_DIR, courseJson.modules[5].contentFile),
    "utf8"
  );
  const { capstoneMd, answerKey } = parseCapstoneAndAnswerKey(m6raw);

  cached = {
    title: courseJson.course.title,
    subtitle: courseJson.course.subtitle,
    totalHours: courseJson.course.totalHours,
    audience: courseJson.course.audience,
    prerequisites: courseJson.course.prerequisites,
    modules,
    totalLessons: modules.reduce((n, m) => n + m.lessons.length, 0),
    capstone: {
      title: courseJson.capstone.title,
      estimatedHours: courseJson.capstone.estimatedHours,
      components: courseJson.capstone.components,
      format: courseJson.capstone.format,
      md: capstoneMd,
      plainText: `Course capstone: ${courseJson.capstone.title}. ${stripMarkdown(capstoneMd)}`,
    },
    answerKey,
  };
  return cached;
}

export function getCourseNav(): CourseNav {
  const course = getCourse();
  const modules = course.modules.map((m) => ({
    id: m.id,
    slug: m.slug,
    title: m.title,
    estimatedHours: m.estimatedHours,
    lessons: m.lessons.map<NavLesson>((l) => ({
      id: l.id,
      slug: l.slug,
      title: l.title,
      type: l.type,
      href: `/learn/${m.slug}/${l.slug}`,
    })),
  }));
  return {
    courseTitle: course.title,
    totalLessons: course.totalLessons,
    modules,
    flat: modules.flatMap((m) => m.lessons),
  };
}
