import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not allowed",
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <main id="main" className="wrap">
      <p className="kicker">Forbidden</p>
      <h1>That action is closed.</h1>
      <p className="lede">
        Staff cannot edit roles or delete accounts. A member cannot open the office. If you need a different role, ask
        an admin.
      </p>
      <p className="row-actions">
        <Link className="btn btn-copper" href="/desk">
          Personal desk
        </Link>
        <Link className="btn btn-ghost" href="/">
          Public site
        </Link>
      </p>
    </main>
  );
}
