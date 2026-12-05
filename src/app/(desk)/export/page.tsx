import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "CSV" };

export default function ExportPage() {
  return (
    <article className="prose">
      <p className="kicker">CSV</p>
      <h1>Download the rows you can see.</h1>
      <p>
        The course file lists title, owner, required minutes, raw sum, uncapped percent, capped percent, the filed
        sentence, place, sponsor, open day, and session count. The session file lists the course, the day, the minutes,
        and the note. Members receive their own rows. A desk with export permission receives every row.
      </p>
      <p>The file is built when you ask for it. It is not emailed and it is not stored as an upload.</p>
      <p className="row-actions">
        <Link className="btn btn-copper" href="/api/courses/export">
          Courses CSV
        </Link>
        <Link className="btn" href="/api/courses/export?view=sessions">
          Sessions CSV
        </Link>
      </p>
    </article>
  );
}
