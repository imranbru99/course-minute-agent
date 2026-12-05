import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseForm } from "@/components/course-forms";
import { activePeople } from "@/lib/access";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Edit course" };

export default async function AdminEditCoursePage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("courses.write.all");
  const { id } = await params;
  const course = await prisma.course.findUnique({ where: { id } });
  if (!course) notFound();
  const people = await activePeople();
  return (
    <div className="stack">
      <div>
        <p className="kicker">Edit</p>
        <h1>{course.title}</h1>
      </div>
      <CourseForm
        base="admin"
        people={people}
        course={{
          id: course.id,
          title: course.title,
          requiredMinutes: course.requiredMinutes,
          place: course.place,
          sponsor: course.sponsor,
          openedOn: isoDate(course.openedOn),
          userId: course.userId,
        }}
      />
    </div>
  );
}
