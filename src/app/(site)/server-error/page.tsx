import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Server error",
  description: "What to do when Course Minute cannot finish a request.",
  robots: { index: false, follow: false },
};

export default function ServerErrorPage() {
  return (
    <article className="prose">
      <p className="kicker">Server error</p>
      <h1>When a request does not finish</h1>
      <p>
        This page explains a server failure. It is not itself an error. If a screen shows the recovery panel instead,
        the request died while reading or writing. Try it again. A saved course remains on the ledger if the write
        completed before the failure.
      </p>
      <p>
        Admins can read the audit log for the last successful action. Jobs that failed keep a last-error line on the
        job row. There is no separate /500 address.
      </p>
      <p>
        <Link href="/">Return home</Link>
      </p>
    </article>
  );
}
