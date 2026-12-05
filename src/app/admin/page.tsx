import type { Metadata } from "next";
import Link from "next/link";
import { FiledSentence, MinuteBar } from "@/components/bits";
import { prisma } from "@/lib/db";
import { courseEnabled } from "@/lib/settings";
import { processJobs } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata: Metadata = { title: "Office" };

export default async function AdminHome() {
  const actor = await requireDesk();
  const [courses, users, pending, enabled, safety] = await Promise.all([
    prisma.course.count(),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
    courseEnabled(),
    prisma.course.findFirst({ where: { title: "Safety briefing" } }),
  ]);
  return (
    <div className="stack">
      <div>
        <p className="kicker">Office</p>
        <h1>Every course on this install.</h1>
        <p className="lede">
          Signed in as {actor.name}. courseEnabled is {enabled ? "on" : "off"}. {pending} job{pending === 1 ? "" : "s"} waiting.
        </p>
      </div>
      <div className="grid-3">
        <section className="stat">
          <p className="muted">Courses</p>
          <p className="stat-num">{courses}</p>
        </section>
        <section className="stat">
          <p className="muted">People</p>
          <p className="stat-num">{users}</p>
        </section>
        <section className="stat">
          <p className="muted">Pending COURSE_PCT</p>
          <p className="stat-num">{pending}</p>
        </section>
      </div>
      {safety ? (
        <section className="panel">
          <p className="muted small">Seeded course</p>
          <h2>{safety.title}</h2>
          <FiledSentence
            filing={safety.filing}
            rawMinutes={safety.rawMinutes}
            requiredMinutes={safety.requiredMinutes}
            rawPercent={safety.rawPercent}
          />
          <MinuteBar raw={safety.rawMinutes} required={safety.requiredMinutes} />
          <Link href={`/admin/courses/${safety.id}`}>Open the row</Link>
        </section>
      ) : null}
      <form action={processJobs}>
        <button className="btn btn-copper" type="submit">
          Run due jobs
        </button>
      </form>
      <p className="muted small">The same queue runs from npm run jobs on the machine that holds prisma/dev.db.</p>
    </div>
  );
}
