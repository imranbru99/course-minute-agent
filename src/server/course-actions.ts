"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { canEditCourse, canViewCourse, resolveOwnerId } from "@/lib/access";
import { MAX_RAW } from "@/lib/course-pct";
import { prisma } from "@/lib/db";
import { enqueueCoursePct } from "@/lib/jobs";
import { revalidateCourseViews } from "@/lib/revalidate";
import type { FormState } from "@/lib/types";
import { parseCourse, parseSession } from "@/lib/validators";
import { requireUser } from "@/server/session";

function safeReturn(value: FormDataEntryValue | null, fallback: string) {
  const path = String(value || "");
  if (path.startsWith("/courses") || path.startsWith("/admin/courses") || path.startsWith("/desk")) return path;
  return fallback;
}

async function refreshRaw(courseId: string) {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: { sessions: { select: { minutes: true } } },
  });
  if (!course) return null;
  const rawMinutes = course.sessions.reduce((sum, session) => sum + session.minutes, 0);
  if (rawMinutes > MAX_RAW) {
    throw new Error(`The raw sum cannot pass ${MAX_RAW} minutes.`);
  }
  return prisma.course.update({
    where: { id: courseId },
    data: { rawMinutes, overRequired: rawMinutes > course.requiredMinutes },
  });
}

export async function createCourse(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const parsed = parseCourse(formData);
  if (!parsed.ok) return { error: parsed.error };
  const ownerId = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
  if (!ownerId) return { error: "Choose an active person for this course." };
  if (!canEditCourse(actor, ownerId)) return { error: "You cannot open a course on that ledger." };

  const course = await prisma.course.create({
    data: { ...parsed.data, userId: ownerId, rawMinutes: 0, overRequired: false },
  });
  await enqueueCoursePct(course.id, actor.id);
  await writeAudit(actor.id, "course.create", "Course", course.id, `Opened ${course.title} for ${ownerId}. Required ${course.requiredMinutes}.`);
  revalidateCourseViews();
  const base = String(formData.get("base") || "") === "admin" ? "/admin/courses" : "/courses";
  redirect(`${base}/${course.id}?saved=1`);
}

export async function updateCourse(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const existing = await prisma.course.findUnique({ where: { id } });
  if (!existing) return { error: "That course is no longer on the ledger." };
  if (!canEditCourse(actor, existing.userId)) return { error: "You cannot edit that course." };
  const parsed = parseCourse(formData);
  if (!parsed.ok) return { error: parsed.error };

  let ownerId = existing.userId;
  if (String(formData.get("ownerId") || "")) {
    const resolved = await resolveOwnerId(actor, String(formData.get("ownerId") || ""));
    if (!resolved) return { error: "Choose an active person for this course." };
    if (!canEditCourse(actor, resolved)) return { error: "You cannot move that course." };
    ownerId = resolved;
  }

  await prisma.course.update({
    where: { id },
    data: {
      ...parsed.data,
      userId: ownerId,
      overRequired: existing.rawMinutes > parsed.data.requiredMinutes,
    },
  });
  await enqueueCoursePct(id, actor.id);
  await writeAudit(actor.id, "course.update", "Course", id, `Updated ${parsed.data.title}. Required ${parsed.data.requiredMinutes}. Raw sum left at ${existing.rawMinutes}.`);
  revalidateCourseViews();
  revalidatePath(`/courses/${id}`);
  revalidatePath(`/admin/courses/${id}`);
  const base = String(formData.get("base") || "") === "admin" ? "/admin/courses" : "/courses";
  redirect(`${base}/${id}?saved=1`);
}

export async function deleteCourse(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const course = await prisma.course.findUnique({ where: { id } });
  const back = safeReturn(formData.get("returnTo"), "/courses");
  if (!course) redirect(back);
  if (!canEditCourse(actor, course.userId)) redirect("/forbidden");
  if (formData.get("confirm") !== "on") redirect(`${back}/${id}?error=confirm`);
  await prisma.course.delete({ where: { id } });
  await writeAudit(actor.id, "course.delete", "Course", id, `Removed ${course.title}.`);
  revalidateCourseViews();
  redirect(`${back}?saved=1`);
}

export async function addSession(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const courseId = String(formData.get("courseId") || "");
  const course = await prisma.course.findUnique({ where: { id: courseId }, include: { sessions: true } });
  if (!course) return { error: "That course is no longer on the ledger." };
  if (!canEditCourse(actor, course.userId)) return { error: "You cannot log a session on that course." };
  const parsed = parseSession(formData);
  if (!parsed.ok) return { error: parsed.error };
  const nextRaw = course.sessions.reduce((sum, session) => sum + session.minutes, 0) + parsed.data.minutes;
  if (nextRaw > MAX_RAW) return { error: `The raw sum cannot pass ${MAX_RAW} minutes.` };

  const session = await prisma.session.create({ data: { courseId, ...parsed.data } });
  await refreshRaw(courseId);
  await enqueueCoursePct(courseId, actor.id);
  await writeAudit(actor.id, "session.create", "Session", session.id, `Logged ${parsed.data.minutes} minutes on ${course.title}.`);
  revalidateCourseViews();
  const base = String(formData.get("base") || "") === "admin" ? "/admin/courses" : "/courses";
  redirect(`${base}/${courseId}?saved=1`);
}

export async function updateSession(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const session = await prisma.session.findUnique({ where: { id }, include: { course: { include: { sessions: true } } } });
  if (!session) return { error: "That session is no longer on the ledger." };
  if (!canViewCourse(actor, session.course.userId) || !canEditCourse(actor, session.course.userId)) {
    return { error: "You cannot edit that session." };
  }
  const parsed = parseSession(formData);
  if (!parsed.ok) return { error: parsed.error };
  const nextRaw =
    session.course.sessions.reduce((sum, row) => sum + row.minutes, 0) - session.minutes + parsed.data.minutes;
  if (nextRaw > MAX_RAW) return { error: `The raw sum cannot pass ${MAX_RAW} minutes.` };

  await prisma.session.update({ where: { id }, data: parsed.data });
  await refreshRaw(session.courseId);
  await enqueueCoursePct(session.courseId, actor.id);
  await writeAudit(actor.id, "session.update", "Session", id, `Updated a session on ${session.course.title} to ${parsed.data.minutes} minutes.`);
  revalidateCourseViews();
  const base = String(formData.get("base") || "") === "admin" ? "/admin/courses" : "/courses";
  redirect(`${base}/${session.courseId}?saved=1`);
}

export async function deleteSession(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const session = await prisma.session.findUnique({ where: { id }, include: { course: true } });
  if (!session) redirect("/courses");
  if (!canEditCourse(actor, session.course.userId)) redirect("/forbidden");
  const base = String(formData.get("base") || "") === "admin" ? "/admin/courses" : "/courses";
  await prisma.session.delete({ where: { id } });
  await refreshRaw(session.courseId);
  await enqueueCoursePct(session.courseId, actor.id);
  await writeAudit(actor.id, "session.delete", "Session", id, `Removed ${session.minutes} minutes from ${session.course.title}.`);
  revalidateCourseViews();
  redirect(`${base}/${session.courseId}?saved=1`);
}
