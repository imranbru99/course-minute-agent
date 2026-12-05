import type { Metadata } from "next";
import Link from "next/link";
import { courseWhere } from "@/lib/access";
import { addDays, isoDate, last7Range } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatDay } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Week" };

export default async function WeekPage() {
  const user = await requireUser();
  const range = last7Range();
  const sessions = await prisma.session.findMany({
    where: { satOn: { gte: range.from, lte: range.to }, course: courseWhere(user) },
    include: { course: { select: { id: true, title: true } } },
    orderBy: { satOn: "asc" },
  });
  const days = Array.from({ length: 7 }, (_, index) => addDays(range.from, index));
  return (
    <div className="stack">
      <div>
        <p className="kicker">Week</p>
        <h1>Seven days of sittings</h1>
        <p className="lede">
          {formatDay(range.from)} to {formatDay(range.to)}. Totals here are minutes logged on the day. They are not a COURSE_PCT filing.
        </p>
      </div>
      <div className="grid-2">
        {days.map((day) => {
          const key = isoDate(day);
          const rows = sessions.filter((session) => isoDate(session.satOn) === key);
          const total = rows.reduce((sum, session) => sum + session.minutes, 0);
          return (
            <section className="panel" key={key}>
              <h2>{formatDay(day)}</h2>
              <p className="stat-num">{total}</p>
              {rows.length === 0 ? <p className="muted">No session.</p> : null}
              <ul>
                {rows.map((session) => (
                  <li key={session.id}>
                    <Link href={`/courses/${session.course.id}`}>{session.course.title}</Link> · {session.minutes} minutes
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
