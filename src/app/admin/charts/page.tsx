import type { Metadata } from "next";
import { MinuteBar } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Charts" };

export default async function ChartsPage() {
  await requirePermission("courses.read.all");
  const courses = await prisma.course.findMany({ orderBy: { rawMinutes: "desc" } });
  const short = courses.filter((course) => course.filing && (course.filedPercent ?? 0) < 100).length;
  const met = courses.filter((course) => course.filedPercent === 100).length;
  const over = courses.filter((course) => course.overRequired).length;
  const open = courses.filter((course) => !course.filing).length;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Charts</p>
        <h1>Raw minutes beside the requirement</h1>
        <p className="lede">These bars compare stored minutes. They are not a second filing. The sentence stays on each course.</p>
      </div>
      <div className="grid-3">
        <section className="stat">
          <p>Still short</p>
          <p className="stat-num">{short}</p>
        </section>
        <section className="stat">
          <p>Minute met</p>
          <p className="stat-num">{met}</p>
        </section>
        <section className="stat">
          <p>Past the minute</p>
          <p className="stat-num">{over}</p>
        </section>
        <section className="stat">
          <p>Unfiled</p>
          <p className="stat-num">{open}</p>
        </section>
      </div>
      {courses.map((course) => (
        <section className="panel" key={course.id}>
          <h2>{course.title}</h2>
          <p className="small muted">
            Raw {course.rawMinutes} · required {course.requiredMinutes}
          </p>
          <MinuteBar raw={course.rawMinutes} required={course.requiredMinutes} />
        </section>
      ))}
    </div>
  );
}
