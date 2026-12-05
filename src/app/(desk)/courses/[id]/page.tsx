import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseView } from "@/components/course-view";
import { canEditCourse, canViewCourse } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Course" };

export default async function CoursePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const { id } = await params;
  const query = await searchParams;
  const course = await prisma.course.findUnique({
    where: { id },
    include: { user: { select: { name: true, email: true } }, sessions: { orderBy: { satOn: "asc" } } },
  });
  if (!course || !canViewCourse(user, course.userId)) notFound();
  return <CourseView course={course} base="desk" canEdit={canEditCourse(user, course.userId)} query={query} />;
}
