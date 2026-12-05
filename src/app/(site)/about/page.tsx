import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Course Minute is a training-time ledger for courses counted in whole minutes.",
};

export default function AboutPage() {
  return (
    <article className="prose">
      <p className="kicker">About</p>
      <h1>A yard ledger for minutes that were sat.</h1>
      <p>
        Course Minute is for people who already know how long a talk is supposed to last. A safety briefing is sixty
        minutes. A visitor escort brief is fifteen. The ledger does not invent a curriculum. It stores the title, the
        required minutes, and the sessions someone actually logged.
      </p>
      <p>
        Coordinators use it when attendance is a duration, not a checkbox. A person can sit twenty-five minutes on
        Monday and twenty on Wednesday. The raw sum is forty-five. The sentence, once filed, is 45 of 60, 75 percent.
      </p>
      <p>
        The office desk is for admins and staff. Members see their own courses. Staff can work every ledger, run the
        filing job, and edit the journal. Staff cannot change roles and cannot delete accounts. That refusal lives in
        the server action, not only in the button.
      </p>
      <p>
        Course Minute is published by Imran Ahmed. Questions about this install go to the <Link href="/contact">contact form</Link> or
        to me@imrandev.bd. The source account is <a href="https://github.com/imranbru99">imranbru99</a>.
      </p>
    </article>
  );
}
