import { courseInclude } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { isoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new Response("Sign in required.", { status: 401 });
  const own = can(user, "courses.read.own") || can(user, "courses.read.all");
  if (!own) return new Response("Forbidden.", { status: 403 });
  const all = can(user, "export.courses") || can(user, "courses.read.all");
  const where = all ? {} : { userId: user.id };
  const view = new URL(request.url).searchParams.get("view");

  if (view === "sessions") {
    const sessions = await prisma.session.findMany({
      where: { course: where },
      include: { course: { select: { title: true, user: { select: { email: true } } } } },
      orderBy: { satOn: "asc" },
    });
    const csv = toCsv([
      ["course", "owner", "satOn", "minutes", "note"],
      ...sessions.map((session) => [
        session.course.title,
        session.course.user.email,
        isoDate(session.satOn),
        session.minutes,
        session.note,
      ]),
    ]);
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=course-minute-sessions.csv",
      },
    });
  }

  const courses = await prisma.course.findMany({ where, include: courseInclude, orderBy: { title: "asc" } });
  const csv = toCsv([
    ["title", "owner", "email", "requiredMinutes", "rawMinutes", "rawPercent", "filedPercent", "filing", "place", "sponsor", "openedOn", "sessions"],
    ...courses.map((course) => [
      course.title,
      course.user.name,
      course.user.email,
      course.requiredMinutes,
      course.rawMinutes,
      course.rawPercent,
      course.filedPercent,
      course.filing,
      course.place,
      course.sponsor,
      isoDate(course.openedOn),
      course._count.sessions,
    ]),
  ]);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=course-minute-courses.csv",
    },
  });
}
