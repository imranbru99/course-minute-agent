import type { Metadata } from "next";
import Link from "next/link";
import { MinuteBar } from "@/components/bits";
import { courseInclude, courseWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Minute bar" };

export default async function BoardPage() {
  const user = await requireUser();
  const courses = await prisma.course.findMany({
    where: courseWhere(user),
    include: courseInclude,
    orderBy: { rawMinutes: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Minute bar</p>
        <h1>Copper against the required tick.</h1>
        <p className="lede">The fill is every logged minute. The tick is the requirement. A fill that passes the tick is a raw sum the sentence will still cap at 100.</p>
      </div>
      {courses.length === 0 ? <p className="panel">No courses to draw yet.</p> : null}
      {courses.map((course) => (
        <section className="panel bar-row" key={course.id}>
          <h2>
            <Link href={`/courses/${course.id}`}>{course.title}</Link>
          </h2>
          <p>
            {course.rawMinutes} logged · {course.requiredMinutes} required · {course.filing || "not filed"}
          </p>
          <MinuteBar raw={course.rawMinutes} required={course.requiredMinutes} />
        </section>
      ))}
    </div>
  );
}
