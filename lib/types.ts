export type CalloutType =
  | "objectives"
  | "example"
  | "inside"
  | "exercise"
  | "takeaway"
  | "warning";

export type Block =
  | { kind: "markdown"; md: string }
  | { kind: "callout"; type: CalloutType; md: string }
  | { kind: "quiz" }
  | { kind: "kpi" };

export type LessonType = "overview" | "reading" | "exercise" | "quiz";

export interface QuizQuestion {
  question: string;
  answer: string;
}

export interface Lesson {
  /** unique within the course: `${moduleSlug}/${lessonSlug}` */
  id: string;
  slug: string;
  title: string;
  type: LessonType;
  blocks: Block[];
  /** markdown-stripped text for the speech engine */
  plainText: string;
}

export interface CourseModule {
  id: number;
  slug: string;
  title: string;
  estimatedHours: number;
  objectives: string[];
  sections: string[];
  quiz: QuizQuestion[];
  exerciseTitle: string | null;
  lessons: Lesson[];
}

export interface Course {
  title: string;
  subtitle: string;
  totalHours: string;
  audience: string;
  prerequisites: string;
  modules: CourseModule[];
  totalLessons: number;
  capstone: {
    title: string;
    estimatedHours: number;
    components: string[];
    format: string;
    md: string;
    plainText: string;
  };
  answerKey: {
    sections: { title: string; md: string }[];
    outro: string;
  };
}

/* ---- serializable navigation data passed to client components ---- */

export interface NavLesson {
  id: string;
  slug: string;
  title: string;
  type: LessonType;
  href: string;
}

export interface NavModule {
  id: number;
  slug: string;
  title: string;
  estimatedHours: number;
  lessons: NavLesson[];
}

export interface CourseNav {
  courseTitle: string;
  totalLessons: number;
  modules: NavModule[];
  /** flat, course-ordered lesson list (for prev/next + continue) */
  flat: NavLesson[];
}
