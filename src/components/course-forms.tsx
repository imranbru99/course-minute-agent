"use client";

import { useActionState } from "react";
import { addSession, createCourse, updateCourse, updateSession } from "@/server/course-actions";
import type { FormState, PersonOption } from "@/lib/types";

const initial: FormState = { error: "" };

export function CourseForm({
  base,
  people,
  course,
}: {
  base: "desk" | "admin";
  people: PersonOption[] | null;
  course?: {
    id: string;
    title: string;
    requiredMinutes: number;
    place: string;
    sponsor: string;
    openedOn: string;
    userId: string;
  };
}) {
  const actionFn = course ? updateCourse : createCourse;
  const [state, formAction, pending] = useActionState(actionFn, initial);
  return (
    <form action={formAction} className="panel">
      <input type="hidden" name="base" value={base} />
      {course ? <input type="hidden" name="id" value={course.id} /> : null}
      {state.error ? <p className="error">{state.error}</p> : null}
      <label className="field">
        <span>Title</span>
        <input name="title" defaultValue={course?.title} required minLength={2} maxLength={120} />
      </label>
      <div className="form-grid">
        <label className="field">
          <span>Required minutes</span>
          <input name="requiredMinutes" inputMode="numeric" defaultValue={course?.requiredMinutes ?? 60} required />
        </label>
        <label className="field">
          <span>Opened on</span>
          <input name="openedOn" type="date" defaultValue={course?.openedOn ?? ""} required />
        </label>
        <label className="field">
          <span>Place</span>
          <input name="place" defaultValue={course?.place} maxLength={80} />
        </label>
        <label className="field">
          <span>Sponsor</span>
          <input name="sponsor" defaultValue={course?.sponsor} maxLength={80} />
        </label>
      </div>
      {people ? (
        <label className="field">
          <span>Ledger</span>
          <select name="ownerId" defaultValue={course?.userId || people[0]?.id}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} · {person.email}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <p className="muted small">Required minutes are a whole number. Logged sessions add to the raw sum. COURSE_PCT files the sentence after the job runs.</p>
      <button className="btn btn-copper" type="submit" disabled={pending}>
        {pending ? "Saving…" : course ? "Save course" : "Open course"}
      </button>
    </form>
  );
}

export function SessionForm({ courseId, base }: { courseId: string; base: "desk" | "admin" }) {
  const [state, action, pending] = useActionState(addSession, initial);
  return (
    <form action={action} className="panel">
      <input type="hidden" name="courseId" value={courseId} />
      <input type="hidden" name="base" value={base} />
      <h3>Log a session</h3>
      {state.error ? <p className="error">{state.error}</p> : null}
      <div className="form-grid">
        <label className="field">
          <span>Minutes</span>
          <input name="minutes" inputMode="numeric" required />
        </label>
        <label className="field">
          <span>Sat on</span>
          <input name="satOn" type="date" required />
        </label>
      </div>
      <label className="field">
        <span>Note</span>
        <input name="note" maxLength={180} placeholder="What was sat, in a few words" />
      </label>
      <button className="btn btn-copper" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Add minutes"}
      </button>
    </form>
  );
}

export function SessionEditForm({
  session,
  base,
}: {
  base: "desk" | "admin";
  session: { id: string; minutes: number; satOn: string; note: string };
}) {
  const [state, action, pending] = useActionState(updateSession, initial);
  return (
    <form action={action} className="stack">
      <input type="hidden" name="id" value={session.id} />
      <input type="hidden" name="base" value={base} />
      {state.error ? <p className="error">{state.error}</p> : null}
      <div className="form-grid">
        <label className="field">
          <span>Minutes</span>
          <input name="minutes" inputMode="numeric" defaultValue={session.minutes} required />
        </label>
        <label className="field">
          <span>Sat on</span>
          <input name="satOn" type="date" defaultValue={session.satOn} required />
        </label>
        <label className="field">
          <span>Note</span>
          <input name="note" defaultValue={session.note} maxLength={180} />
        </label>
      </div>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Update session"}
      </button>
    </form>
  );
}
