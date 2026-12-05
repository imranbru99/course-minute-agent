import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseForm } from "@/components/course-forms";
import { activePeople, canEditCourse, canWriteAll } from "@/lib/access";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Edit course" };

export default async function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const course = await prisma.course.findUnique({ where: { id } });
  if (!course || !canEditCourse(user, course.userId)) notFound();
  const people = canWriteAll(user) ? await activePeople() : null;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Edit</p>
        <h1>{course.title}</h1>
        <p className="lede">Changing the required minutes queues COURSE_PCT again. The raw sum stays until the job rewrites the sentence.</p>
      </div>
      <CourseForm
        base="desk"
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
