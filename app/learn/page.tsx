import { redirect } from "next/navigation";
import { getCourseNav } from "@/lib/content";

export default function LearnIndex() {
  const nav = getCourseNav();
  redirect(nav.flat[0].href);
}
