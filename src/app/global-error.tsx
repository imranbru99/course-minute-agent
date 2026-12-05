"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Georgia, serif", background: "#141311", color: "#f6f0e8", padding: "2rem" }}>
        <h1>Course Minute hit a server error.</h1>
        <p>
          The shell itself failed. Refresh the page. If it keeps failing, an admin can read the audit log after the app
          is up.{error.digest ? ` Reference ${error.digest}.` : ""}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          style={{ background: "#e39a5c", color: "#2a160c", border: 0, borderRadius: 999, padding: "0.55rem 0.95rem", fontWeight: 700 }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
