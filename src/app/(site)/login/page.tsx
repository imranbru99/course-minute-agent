import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/forms";
import { one } from "@/lib/format";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to a Course Minute ledger.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const next = one((await searchParams).next) || "/desk";
  const safe = next.startsWith("/") && !next.startsWith("//") ? next : "/desk";
  return (
    <article className="grid-2">
      <div>
        <p className="kicker">Sign in</p>
        <h1>Open your minute ledger.</h1>
        <p className="lede">Members land on their courses. Staff and admins can also open the office.</p>
        <LoginForm next={safe} />
        <p>
          New here? <Link href="/register">Open a ledger</Link>.
        </p>
      </div>
      <aside className="panel">
        <h2>This install</h2>
        <p>Three desks are seeded. Passwords are for this local ledger only.</p>
        <ul>
          <li>admin@courseminute.test · Admin12345!</li>
          <li>staff@courseminute.test · Staff12345!</li>
          <li>user@courseminute.test · User12345!</li>
        </ul>
        <p className="small muted">Priya Sen’s ledger holds Safety briefing: 45 of 60, 75 percent.</p>
      </aside>
    </article>
  );
}
