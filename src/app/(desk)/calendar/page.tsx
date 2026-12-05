import type { Metadata } from "next";
import Link from "next/link";
import { courseWhere } from "@/lib/access";
import { isoDate, monthCells, parseMonth } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { formatMonth, one } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Calendar" };

export default async function CalendarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const now = new Date();
  const requested = parseMonth(one((await searchParams).month));
  const year = requested?.year ?? now.getUTCFullYear();
  const monthIndex = requested?.monthIndex ?? now.getUTCMonth();
  const { start, end, cells } = monthCells(year, monthIndex);
  const sessions = await prisma.session.findMany({
    where: { satOn: { gte: start, lte: end }, course: courseWhere(user) },
    select: { satOn: true, minutes: true },
  });
  const byDay = new Map<string, number>();
  for (const session of sessions) {
    const key = isoDate(session.satOn);
    byDay.set(key, (byDay.get(key) ?? 0) + session.minutes);
  }
  const prev = new Date(Date.UTC(year, monthIndex - 1, 1));
  const next = new Date(Date.UTC(year, monthIndex + 1, 1));
  const stamp = (date: Date) => `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
  return (
    <div className="stack">
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">Calendar</p>
          <h1>{formatMonth(start)}</h1>
          <p className="lede">Each cell is the raw minutes logged that day. Open a course to see the filed sentence.</p>
        </div>
        <div className="row-actions">
          <Link className="btn btn-ghost" href={`/calendar?month=${stamp(prev)}`}>
            Previous
          </Link>
          <Link className="btn btn-ghost" href={`/calendar?month=${stamp(next)}`}>
            Next
          </Link>
        </div>
      </div>
      <div className="cal" aria-label="Month of sessions">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label) => (
          <div className="cal-head" key={label}>
            {label}
          </div>
        ))}
        {cells.map((day, index) => (
          <div className="cal-cell" key={day ? isoDate(day) : `empty-${index}`}>
            {day ? (
              <>
                <strong>{day.getUTCDate()}</strong>
                <div className="small">{byDay.get(isoDate(day)) ? `${byDay.get(isoDate(day))} min` : ""}</div>
              </>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
