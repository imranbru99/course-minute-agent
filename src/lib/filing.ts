import { writeAudit } from "@/lib/audit";
import { COURSE_PCT, filedLine, rawWholePercent } from "@/lib/course-pct";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { courseEnabled } from "@/lib/settings";

export function parseCoursePayload(payload: string) {
  let parsed: { courseId?: string };
  try {
    parsed = JSON.parse(payload) as { courseId?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.courseId || typeof parsed.courseId !== "string") {
    throw new Error("Job payload is missing courseId.");
  }
  return { courseId: parsed.courseId };
}

export async function applyCoursePct(courseId: string, actorId: string | null) {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: { user: true, sessions: true },
  });
  if (!course) throw new Error("That course is no longer on the ledger.");

  const rawMinutes = course.sessions.reduce((sum, session) => sum + session.minutes, 0);
  const when = isoDate(course.openedOn);

  if (!(await courseEnabled())) {
    await prisma.course.update({
      where: { id: courseId },
      data: { rawMinutes, overRequired: rawMinutes > course.requiredMinutes },
    });
    const detail = `Skipped ${course.title} for ${course.user.email} because courseEnabled is off. Raw sum stored: ${rawMinutes}. The sentence was left unchanged.`;
    await writeAudit(actorId, "course.skip", "Course", courseId, detail);
    return detail;
  }

  const rawPercent = rawWholePercent(rawMinutes, course.requiredMinutes);
  const shown = COURSE_PCT(rawMinutes, course.requiredMinutes);
  const line = filedLine(rawMinutes, course.requiredMinutes);
  const previous = course.filing;
  const overRequired = rawMinutes > course.requiredMinutes;

  await prisma.course.update({
    where: { id: courseId },
    data: {
      rawMinutes,
      rawPercent,
      filedPercent: shown,
      filing: line,
      overRequired,
    },
  });

  const detail = `COURSE_PCT for ${course.user.email} on ${when}. ${course.title}. Required ${course.requiredMinutes}. Raw sum ${rawMinutes}. Uncapped ${rawPercent}. Filed ${line}.`;
  await writeAudit(actorId, "course.file", "Course", courseId, detail);

  if (line !== previous && course.user.notifyOnFiling && course.user.active) {
    const title = overRequired ? "Raw sum past the requirement" : shown === 100 ? "Minute met" : "Still short";
    await prisma.notification.create({
      data: {
        userId: course.userId,
        title,
        body: `${when} · ${course.title} · ${line}. Raw sum stored: ${rawMinutes}. ${
          rawPercent > 100 ? `Uncapped whole percent: ${rawPercent}. The sentence caps the percent at 100.` : "The sentence percent is the whole percent of required minutes."
        } This is a record of minutes typed into the ledger. It is not a certificate.`,
      },
    });
  }

  return detail;
}
