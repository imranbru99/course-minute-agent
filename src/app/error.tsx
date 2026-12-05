"use client";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap">
      <p className="kicker">Something stalled</p>
      <h1>The ledger could not finish that view.</h1>
      <p className="lede">
        The page failed while reading or saving. Minutes already stored stay in the database.
        {error.digest ? ` Reference ${error.digest}.` : ""}
      </p>
      <button className="btn btn-copper" type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
