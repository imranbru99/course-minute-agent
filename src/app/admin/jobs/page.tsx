import type { Metadata } from "next";
import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { enqueueFiling, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Jobs" };

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const [jobs, courses] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: { select: { email: true } } } }),
    prisma.course.findMany({ orderBy: { title: "asc" }, select: { id: true, title: true } }),
  ]);
  return (
    <div className="stack">
      <div>
        <p className="kicker">COURSE_PCT</p>
        <h1>Job queue</h1>
        <p className="lede">Run due jobs here, or run npm run jobs where the database file lives.</p>
      </div>
      <Flash query={await searchParams} />
      <form action={processJobs}>
        <button className="btn btn-copper" type="submit">
          Run due jobs
        </button>
      </form>
      <form action={enqueueFiling} className="panel">
        <label className="field">
          <span>Queue a course</span>
          <select name="courseId">
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </label>
        <button className="btn" type="submit">
          Queue COURSE_PCT
        </button>
      </form>
      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Status</th>
              <th>By</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{formatDayTime(job.createdAt)}</Link>
                </td>
                <td>{job.status}</td>
                <td>{job.createdBy?.email || "—"}</td>
                <td>{job.result || job.lastError || job.payload}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
