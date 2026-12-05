import type { Metadata } from "next";
import Link from "next/link";
import { Disclaimer, FiledSentence, MinuteBar } from "@/components/bits";
import { courseInclude, courseWhere } from "@/lib/access";
import { prisma } from "@/lib/db";
import { courseEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Desk" };

export default async function DeskPage() {
  const user = await requireUser();
  const [courses, unread, enabled] = await Promise.all([
    prisma.course.findMany({
      where: courseWhere(user),
      include: courseInclude,
      orderBy: { updatedAt: "desc" },
      take: 6,
    }),
    prisma.notification.count({ where: { userId: user.id, read: false } }),
    courseEnabled(),
  ]);
  const safety = courses.find((course) => course.title === "Safety briefing");
  return (
    <div className="stack">
      <div>
        <p className="kicker">{user.role}</p>
        <h1>{user.name.split(" ")[0]}, your minute desk.</h1>
        <p className="lede">
          {unread} unread {unread === 1 ? "notice" : "notices"}. courseEnabled is {enabled ? "on" : "off"}.
        </p>
        <Disclaimer />
      </div>
      {safety ? (
        <section className="panel">
          <FiledSentence
            filing={safety.filing}
            rawMinutes={safety.rawMinutes}
            requiredMinutes={safety.requiredMinutes}
            rawPercent={safety.rawPercent}
          />
          <MinuteBar raw={safety.rawMinutes} required={safety.requiredMinutes} />
          <Link href={`/courses/${safety.id}`}>Open Safety briefing</Link>
        </section>
      ) : null}
      <div className="grid-3">
        {courses.map((course) => (
          <Link className="panel" key={course.id} href={`/courses/${course.id}`} style={{ textDecoration: "none" }}>
            <h2>{course.title}</h2>
            <p>{course.filing || `Raw sum ${course.rawMinutes}, not filed`}</p>
            <MinuteBar raw={course.rawMinutes} required={course.requiredMinutes} />
          </Link>
        ))}
      </div>
      {courses.length === 0 ? <p className="panel">No courses on this ledger yet. Open one and set the required minutes.</p> : null}
    </div>
  );
}
