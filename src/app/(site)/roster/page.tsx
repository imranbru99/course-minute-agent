import type { Metadata } from "next";
import { CourseChip, MinuteBar } from "@/components/bits";

export const metadata: Metadata = {
  title: "Roster",
  description: "How a Course Minute roster reads: place, sponsor, raw sum, and the filed sentence.",
};

const samples = [
  { title: "Safety briefing", place: "North yard hut", sponsor: "Site induction", raw: 45, required: 60, filing: "45 of 60, 75 percent", filed: 75, over: false },
  { title: "Spill kit drill", place: "Chemical store", sponsor: "Environment", raw: 10, required: 25, filing: "10 of 25, 40 percent", filed: 40, over: false },
  { title: "Visitor escort brief", place: "Gatehouse", sponsor: "Security", raw: 15, required: 15, filing: "15 of 15, 100 percent", filed: 100, over: false },
  { title: "Night shift handover", place: "Control room", sponsor: "Operations", raw: 55, required: 40, filing: "", filed: null, over: true },
];

export default function RosterPage() {
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Roster</p>
        <h1>Places, sponsors, and the copper bar.</h1>
        <p>
          A roster row is a course you can point at: a hut, a store, a gatehouse, a control room. The sponsor is the
          team that asked for the minutes.           These four rows are taken from the seeded ledger. The night shift row is
          waiting on COURSE_PCT, so it has a raw sum and no sentence yet. The full ledger also holds a fire warden refresher and a December toolbox talk.
        </p>
      </div>
      {samples.map((row) => (
        <section className="panel" key={row.title}>
          <div className="row-actions" style={{ justifyContent: "space-between" }}>
            <h2>{row.title}</h2>
            <CourseChip filing={row.filing} filedPercent={row.filed} overRequired={row.over} />
          </div>
          <p className="muted small">
            {row.place} · {row.sponsor}
          </p>
          <MinuteBar raw={row.raw} required={row.required} />
          <p>{row.filing || `Raw sum stored: ${row.raw}. Sentence not filed.`}</p>
        </section>
      ))}
    </article>
  );
}
