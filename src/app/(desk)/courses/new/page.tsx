import type { Metadata } from "next";
import { CourseForm } from "@/components/course-forms";
import { activePeople, canWriteAll } from "@/lib/access";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Open a course" };

export default async function NewCoursePage() {
  const user = await requireUser();
  const people = canWriteAll(user) ? await activePeople() : null;
  return (
    <div className="stack">
      <div>
        <p className="kicker">New</p>
        <h1>Open a course</h1>
        <p className="lede">Set the title and the whole minutes it requires. Sessions come after.</p>
      </div>
      <CourseForm base="desk" people={people} />
    </div>
  );
}
