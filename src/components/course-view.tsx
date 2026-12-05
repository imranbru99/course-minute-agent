import Link from "next/link";
import { CourseChip, Disclaimer, FiledSentence, Flash, MinuteBar } from "@/components/bits";
import { SessionEditForm, SessionForm } from "@/components/course-forms";
import { isoDate } from "@/lib/dates";
import { formatDay } from "@/lib/format";
import { deleteCourse, deleteSession } from "@/server/course-actions";

type CourseShape = {
  id: string;
  title: string;
  requiredMinutes: number;
  rawMinutes: number;
  rawPercent: number | null;
  filedPercent: number | null;
  filing: string;
  place: string;
  sponsor: string;
  openedOn: Date;
  overRequired: boolean;
  user: { name: string; email: string };
  sessions: Array<{ id: string; minutes: number; satOn: Date; note: string }>;
};

export function CourseView({
  course,
  base,
  canEdit,
  query,
}: {
  course: CourseShape;
  base: "desk" | "admin";
  canEdit: boolean;
  query: Record<string, string | string[] | undefined>;
}) {
  const href = base === "admin" ? `/admin/courses/${course.id}` : `/courses/${course.id}`;
  const list = base === "admin" ? "/admin/courses" : "/courses";
  return (
    <div className="stack">
      <Flash query={query} />
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">{course.sponsor || "Course"}</p>
          <h1>{course.title}</h1>
          <p className="muted">
            {course.user.name} · {course.place || "No place set"} · opened {formatDay(course.openedOn)}
          </p>
        </div>
        <CourseChip filing={course.filing} filedPercent={course.filedPercent} overRequired={course.overRequired} />
      </div>
      <section className="panel">
        <FiledSentence
          filing={course.filing}
          rawMinutes={course.rawMinutes}
          requiredMinutes={course.requiredMinutes}
          rawPercent={course.rawPercent}
        />
        <MinuteBar raw={course.rawMinutes} required={course.requiredMinutes} />
        <p className="small muted">The copper fill is the raw sum. The pale tick is the required minute. The fill can pass the tick. The sentence percent cannot pass 100.</p>
        <Disclaimer />
      </section>
      <section className="stack">
        <h2>Sessions</h2>
        {course.sessions.length === 0 ? <p className="panel">No sessions yet. The raw sum is {course.rawMinutes}.</p> : null}
        {course.sessions.map((session) => (
          <article key={session.id} className="panel">
            <p>
              <strong>{session.minutes} minutes</strong> · {formatDay(session.satOn)}
              {session.note ? ` · ${session.note}` : ""}
            </p>
            {canEdit ? (
              <>
                <SessionEditForm
                  base={base}
                  session={{ id: session.id, minutes: session.minutes, satOn: isoDate(session.satOn), note: session.note }}
                />
                <form action={deleteSession} className="inline-form">
                  <input type="hidden" name="id" value={session.id} />
                  <input type="hidden" name="base" value={base} />
                  <button className="btn btn-ghost" type="submit">
                    Remove session
                  </button>
                </form>
              </>
            ) : null}
          </article>
        ))}
      </section>
      {canEdit ? <SessionForm courseId={course.id} base={base} /> : null}
      <div className="row-actions no-print">
        <Link className="btn" href={list}>
          Back to courses
        </Link>
        {canEdit ? (
          <Link className="btn btn-copper" href={`${href}/edit`}>
            Edit course
          </Link>
        ) : null}
        {canEdit ? (
          <form action={deleteCourse} className="inline-form">
            <input type="hidden" name="id" value={course.id} />
            <input type="hidden" name="returnTo" value={list} />
            <label className="check">
              <input type="checkbox" name="confirm" />
              <span>Confirm removal</span>
            </label>
            <button className="btn btn-danger" type="submit">
              Remove course
            </button>
          </form>
        ) : null}
      </div>
    </div>
  );
}
