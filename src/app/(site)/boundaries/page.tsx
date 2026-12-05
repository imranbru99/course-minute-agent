import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Boundaries",
  description: "What Course Minute refuses to be: no certificates, email, checkout, upload, or live model.",
};

export default function BoundariesPage() {
  return (
    <article className="prose">
      <p className="kicker">Boundaries</p>
      <h1>The flag only files, or it does not.</h1>
      <p>
        courseEnabled is the switch for COURSE_PCT. When it is on, a due job writes the capped percent into the
        sentence and stores the uncapped percent next to the raw sum. When it is off, the job records a skip. Courses
        remain editable. Session minutes still add into the raw sum.
      </p>
      <p>
        There is no Redis queue, no outbound email, no card checkout, no file upload, and no live model. Media rows are
        paths to files that already sit in the project. CSV is a download you request while signed in. Notices stay
        inside the app.
      </p>
      <p>
        There is no /500 route. A failed view uses the error screen. A failed shell uses the global error screen. The
        server-error page explains that situation. /forbidden is for a role that cannot take the action, including a
        staff attempt to edit roles or delete a user.
      </p>
    </article>
  );
}
