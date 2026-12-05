import type { Metadata } from "next";
import Link from "next/link";
import { courseWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Sessions" };

export default async function SessionsPage() {
  const user = await requireUser();
  const sessions = await prisma.session.findMany({
    where: { course: courseWhere(user) },
    include: { course: { select: { id: true, title: true } } },
    orderBy: { satOn: "desc" },
  });
  const total = sessions.reduce((sum, session) => sum + session.minutes, 0);
  return (
    <div className="stack">
      <div>
        <p className="kicker">Sessions</p>
        <h1>Logged minutes</h1>
        <p className="lede">
          {sessions.length} sessions, {total} minutes in the raw sums you can see. This list is the sittings, not the filed percent.
        </p>
      </div>
      {sessions.length === 0 ? <p className="panel">No sessions yet.</p> : null}
      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>Day</th>
              <th>Course</th>
              <th>Minutes</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((session) => (
              <tr key={session.id}>
                <td>{formatDay(session.satOn)}</td>
                <td>
                  <Link href={`/courses/${session.course.id}`}>{session.course.title}</Link>
                </td>
                <td>{session.minutes}</td>
                <td>{session.note || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
