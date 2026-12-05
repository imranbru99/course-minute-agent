import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "Desk, office, journal, CSV, and the COURSE_PCT job in Course Minute.",
};

const features = [
  ["Own desk", "Members open courses, log sessions, and read the sentence on their own rows."],
  ["Bands", "Still short, minute met, and past the minute are separate lists. Unfiled courses stay visible."],
  ["Week and calendar", "Sessions sit on the day they were logged. Those views count minutes. They do not recompute the percent."],
  ["Minute bar", "A copper fill for the raw sum and a tick for the required minute, in graphite or on light paper."],
  ["CSV", "Download courses or sessions. The file is generated on request. Nothing is emailed."],
  ["Office", "Admins and staff see every course, the job queue, audit, journal, messages, quotes, and pricing copy."],
  ["Roles", "ADMIN, STAFF, and USER. Staff edits stop at roles and at deleting users."],
  ["courseEnabled", "One switch. It allows or skips the filing sentence. It does not hide courses."],
];

export default function FeaturesPage() {
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Features</p>
        <h1>What the ledger holds.</h1>
        <p>Each item below is a screen you can open after sign-in, or a rule the server enforces.</p>
      </div>
      <div className="grid-2">
        {features.map(([title, body]) => (
          <section className="panel" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
