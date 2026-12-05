import type { Metadata } from "next";
import { CourseIndex } from "@/components/course-index";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "All courses" };

export default async function AdminCoursesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requirePermission("courses.read.all");
  return (
    <CourseIndex
      user={user}
      base="/admin/courses"
      heading="All courses"
      lede="Every ledger on this install. The sentence is COURSE_PCT. The raw sum is the sessions added together."
      query={await searchParams}
    />
  );
}
