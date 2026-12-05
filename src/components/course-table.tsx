import Link from "next/link";
import { CourseChip, MinuteBar } from "@/components/bits";
import { formatDay } from "@/lib/format";
import type { CourseFilters } from "@/lib/types";

export type CourseListRow = {
  id: string;
  title: string;
  requiredMinutes: number;
  rawMinutes: number;
  rawPercent: number | null;
  filedPercent: number | null;
  filing: string;
  place: string;
  sponsor: string;
  openedOn: Date;
  overRequired: boolean;
  user: { name: string; email: string };
  _count: { sessions: number };
};

export function CourseFilters({ action, values, lockedBand }: { action: string; values: CourseFilters; lockedBand?: boolean }) {
  return (
    <form className="panel no-print" action={action} method="get">
      {lockedBand ? <input type="hidden" name="band" value={values.band} /> : null}
      <div className="form-grid">
        <label className="field">
          <span>Search</span>
          <input name="q" defaultValue={values.q} placeholder="Title, place, or sponsor" />
        </label>
        <label className="field">
          <span>Place</span>
          <input name="place" defaultValue={values.place} />
        </label>
        <label className="field">
          <span>From</span>
          <input name="from" type="date" defaultValue={values.from} />
        </label>
        <label className="field">
          <span>To</span>
          <input name="to" type="date" defaultValue={values.to} />
        </label>
        {lockedBand ? null : (
          <label className="field">
            <span>Band</span>
            <select name="band" defaultValue={values.band}>
              <option value="">Any</option>
              <option value="open">Unfiled</option>
              <option value="short">Still short</option>
              <option value="met">Minute met</option>
              <option value="over">Past the minute</option>
            </select>
          </label>
        )}
      </div>
      <button className="btn" type="submit">
        Filter
      </button>
    </form>
  );
}

export function CourseTable({ rows, base, showOwner }: { rows: CourseListRow[]; base: string; showOwner?: boolean }) {
  if (!rows.length) {
    return <p className="panel">No courses match this view. Open a course and log whole minutes, then run COURSE_PCT.</p>;
  }
  return (
    <div className="table-wrap panel">
      <table>
        <thead>
          <tr>
            <th>Course</th>
            {showOwner ? <th>Person</th> : null}
            <th>Raw sum</th>
            <th>Sentence</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>
                <Link href={`${base}/${row.id}`}>
                  <strong>{row.title}</strong>
                </Link>
                <div className="muted small">
                  {row.place || "No place"} · {row.sponsor || "No sponsor"} · opened {formatDay(row.openedOn)} · {row._count.sessions} sessions
                </div>
                <MinuteBar raw={row.rawMinutes} required={row.requiredMinutes} />
              </td>
              {showOwner ? (
                <td>
                  {row.user.name}
                  <div className="muted small">{row.user.email}</div>
                </td>
              ) : null}
              <td>
                {row.rawMinutes} of {row.requiredMinutes}
                <div>
                  <CourseChip filing={row.filing} filedPercent={row.filedPercent} overRequired={row.overRequired} />
                </div>
              </td>
              <td>{row.filing || "Not filed yet"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
