import Link from "next/link";
import { courseInclude, filterWhere, scopedWhere, seesAllCourses } from "@/lib/access";
import { prisma } from "@/lib/db";
import { readFilters } from "@/lib/validators";
import type { SessionUser } from "@/lib/types";
import { CourseFilters, CourseTable } from "@/components/course-table";

export async function CourseIndex({
  user,
  base,
  heading,
  lede,
  query,
  lockBand,
  filterAction,
}: {
  user: SessionUser;
  base: string;
  heading: string;
  lede: string;
  query: Record<string, string | string[] | undefined>;
  lockBand?: string;
  filterAction?: string;
}) {
  const filters = readFilters(query);
  if (lockBand) filters.band = lockBand;
  const rows = await prisma.course.findMany({
    where: scopedWhere(user, filterWhere(filters)),
    include: courseInclude,
    orderBy: [{ openedOn: "desc" }, { title: "asc" }],
  });
  const showOwner = seesAllCourses(user) || base.startsWith("/admin");
  return (
    <div className="stack">
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">Ledger</p>
          <h1>{heading}</h1>
          <p className="lede">{lede}</p>
        </div>
        <Link className="btn btn-copper no-print" href={`${base}/new`}>
          Open a course
        </Link>
      </div>
      <CourseFilters action={filterAction ?? base} values={filters} lockedBand={Boolean(lockBand)} />
      <CourseTable rows={rows} base={base} showOwner={showOwner} />
    </div>
  );
}
