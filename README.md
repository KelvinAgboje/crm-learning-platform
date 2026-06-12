# CRM Mastery — Learning Platform

A lightweight, Udemy-style e-learning platform purpose-built for the course
**"CRM Mastery: Strategy, Software & Execution"** (6 modules + capstone, 16–18 hours).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static-generates all 49 lesson pages
```

## Stack

- **Next.js 16 (App Router)** — all lesson pages are statically generated from content
- **Tailwind CSS 4** — strict light mode, premium SaaS aesthetic
- **Zustand + `persist`** — completion, quiz verdicts, and resume position in localStorage
- **Web Speech API** — zero-cost lesson narration (play / pause / stop / speed)
- **react-markdown + remark-gfm** — course prose rendered verbatim, tables included
- **Lucide React** — icons

## How content flows

```
content/course-data.json     canonical structure: modules, objectives, 18 quiz Q&As,
                             KPI formulas + worked solution, capstone spec
content/course-content/*.md  full lesson prose, parsed at build time
```

`lib/content.ts` splits each module's markdown at `##` headings into lessons and adds
three synthetic lessons per module: **Overview & Objectives**, **Practical Exercise**,
and an interactive **Knowledge Check**. Labeled blocks (`**[REAL-WORLD EXAMPLE]**`,
`**[INSIDE THE CRM]**`, `**[WARNING]**`, …) become color-coded callouts. Module 4's
exercise embeds the live KPI calculator, validated against the worked solution in the
JSON. Module 6's file is split: the Capstone and Answer Key get their own routes.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Dashboard: hero, progress overview, time remaining, module cards |
| `/learn/[module]/[lesson]` | Learning view: syllabus sidebar, audio player, lesson pane |
| `/capstone` | Capstone brief + assembly checklist |
| `/answer-key` | Collapsible per-module model answers (spoiler-safe) |
| `/CRM_Mastery_Course.pdf` | Print/reference PDF download |

## Notes

- Quizzes are **reveal-and-self-grade** (the source questions are open-ended, with
  model answers). Answers stay hidden until attempted; grading all questions
  auto-completes the Knowledge Check lesson.
- Content discrepancy, flagged per the package's instructions: `course-data.json`
  lists "Data Governance" (module 4) and "Total Cost of Ownership" (module 5) as
  top-level sections, but the markdown renders them as sub-sections of 4.1 / 5.1.
  The markdown is treated as the source of truth, so those modules have 4 section
  lessons each (49 lessons total, not 51).
- Progress is device-local by design (zero-config prototype). Reset it from the
  sidebar footer.
