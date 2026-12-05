import type { Metadata } from "next";
import { CourseIndex } from "@/components/course-index";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Courses" };

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <CourseIndex
      user={user}
      base="/courses"
      heading="Courses"
      lede="Each row is a title, a required minute count, the raw sum of sessions, and the sentence COURSE_PCT filed."
      query={query}
    />
  );
}
