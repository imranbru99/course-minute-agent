import type { Metadata } from "next";
import { FAQ } from "@/lib/copy";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about COURSE_PCT, the hundred cap, courseEnabled, roles, and export.",
};

export default function FaqPage() {
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">FAQ</p>
        <h1>Questions the ledger can answer.</h1>
      </div>
      {FAQ.map(([question, answer]) => (
        <section className="panel" key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
    </article>
  );
}
