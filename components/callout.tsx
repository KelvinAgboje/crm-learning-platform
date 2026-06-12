import type { ReactNode } from "react";
import {
  AlertTriangle,
  ClipboardList,
  Globe2,
  NotebookPen,
  Target,
  Wrench,
} from "lucide-react";
import type { CalloutType } from "@/lib/types";

const CONFIG: Record<
  CalloutType,
  { label: string; icon: typeof Target; wrap: string; chip: string }
> = {
  objectives: {
    label: "Learning Objectives",
    icon: Target,
    wrap: "border-indigo-200/70 bg-indigo-50/50",
    chip: "bg-indigo-100 text-indigo-700",
  },
  example: {
    label: "Real-World Example",
    icon: Globe2,
    wrap: "border-blue-200/70 bg-blue-50/50",
    chip: "bg-blue-100 text-blue-700",
  },
  inside: {
    label: "Inside the CRM — How It's Done",
    icon: Wrench,
    wrap: "border-amber-200/80 bg-amber-50/60",
    chip: "bg-amber-100 text-amber-800",
  },
  exercise: {
    label: "Practical Exercise",
    icon: ClipboardList,
    wrap: "border-purple-200/70 bg-purple-50/50",
    chip: "bg-purple-100 text-purple-700",
  },
  takeaway: {
    label: "Takeaway Task",
    icon: NotebookPen,
    wrap: "border-emerald-200/70 bg-emerald-50/50",
    chip: "bg-emerald-100 text-emerald-700",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangle,
    wrap: "border-red-200/80 bg-red-50/60",
    chip: "bg-red-100 text-red-700",
  },
};

export function Callout({ type, children }: { type: CalloutType; children: ReactNode }) {
  const cfg = CONFIG[type];
  const Icon = cfg.icon;
  return (
    <aside className={`my-7 rounded-2xl border px-5 py-4 sm:px-6 sm:py-5 ${cfg.wrap}`}>
      <div className="mb-1 flex items-center gap-2">
        <span
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${cfg.chip}`}
        >
          <Icon className="h-4 w-4" strokeWidth={2.2} />
        </span>
        <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-zinc-600">
          {cfg.label}
        </span>
      </div>
      <div className="[&_p]:my-3 [&_p:last-child]:mb-1">{children}</div>
    </aside>
  );
}
