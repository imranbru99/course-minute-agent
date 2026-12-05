import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap">
      <p className="kicker">Missing</p>
      <h1>That page is not on the ledger.</h1>
      <p className="lede">The address does not match a public page, a course, or an office screen.</p>
      <p className="row-actions">
        <Link className="btn btn-copper" href="/">
          Public site
        </Link>
        <Link className="btn btn-ghost" href="/desk">
          Desk
        </Link>
      </p>
    </main>
  );
}
