import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Filings" };

export default async function FilingsPage() {
  await requirePermission("courses.read.all");
  const rows = await prisma.course.findMany({
    where: { filing: { not: "" } },
    include: { user: { select: { email: true } } },
    orderBy: { updatedAt: "desc" },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">COURSE_PCT</p>
        <h1>Filed sentences</h1>
        <p className="lede">The sentence shows the capped percent. The raw sum column is the stored total of sessions, even when it is past the requirement.</p>
      </div>
      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Raw sum</th>
              <th>Uncapped</th>
              <th>Sentence</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <Link href={`/admin/courses/${row.id}`}>{row.title}</Link>
                  <div className="muted small">{row.user.email}</div>
                </td>
                <td>
                  {row.rawMinutes} of {row.requiredMinutes}
                </td>
                <td>{row.rawPercent ?? "—"}</td>
                <td>{row.filing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
