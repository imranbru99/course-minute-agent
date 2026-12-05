import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Course Minute ledger on this install.",
};

export default function TermsPage() {
  return (
    <article className="prose">
      <p className="kicker">Terms</p>
      <h1>Use the ledger as a record, not as a licence.</h1>
      <p>
        Course Minute lets you store course titles, required minutes, and logged sessions, and to file a sentence from
        those numbers. You are responsible for the minutes you type. The sentence is arithmetic. It does not confirm
        that a talk happened, that a person understood it, or that a regulator accepts it.
      </p>
      <p>
        Do not use the desk to store secrets you would not put in a shared training log. Do not attempt to change
        another person’s role unless you are an admin. Staff requests that edit roles or delete users are refused.
      </p>
      <p>
        The public prices are a list. They are not an offer that this install will bill. The software is provided as
        the copy running here, without a promise that a particular course will be filed if courseEnabled is off or if
        the job has not been run.
      </p>
      <p>These terms describe the product rules. They are not a substitute for advice about employment or training law.</p>
    </article>
  );
}
