import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseView } from "@/components/course-view";
import { canEditCourse } from "@/lib/access";
import { prisma } from "@/lib/db";
import { enqueueFiling } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Course" };

export default async function AdminCoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("courses.read.all");
  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: { user: { select: { name: true, email: true } }, sessions: { orderBy: { satOn: "asc" } } },
  });
  if (!course) notFound();
  return (
    <div className="stack">
      <CourseView course={course} base="admin" canEdit={canEditCourse(actor, course.userId)} query={await searchParams} />
      <form action={enqueueFiling} className="panel no-print">
        <input type="hidden" name="courseId" value={course.id} />
        <p>Queue COURSE_PCT for this course. A duplicate pending job is not added twice.</p>
        <button className="btn" type="submit">
          Queue filing
        </button>
      </form>
    </div>
  );
}
