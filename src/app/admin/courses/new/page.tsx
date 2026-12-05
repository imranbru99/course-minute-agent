import type { Metadata } from "next";
import { CourseForm } from "@/components/course-forms";
import { activePeople } from "@/lib/access";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Open a course" };

export default async function AdminNewCoursePage() {
  await requirePermission("courses.write.all");
  const people = await activePeople();
  return (
    <div className="stack">
      <div>
        <p className="kicker">New</p>
        <h1>Open a course on any ledger</h1>
      </div>
      <CourseForm base="admin" people={people} />
    </div>
  );
}
