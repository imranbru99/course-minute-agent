import type { Prisma } from "@prisma/client";
import { parseDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import type { CourseFilters, SessionUser } from "@/lib/types";

export function seesAllCourses(user: SessionUser) {
  return can(user, "courses.read.all");
}

export function canWriteAll(user: SessionUser) {
  return can(user, "courses.write.all");
}

export function canWriteCourses(user: SessionUser) {
  return can(user, "courses.write.own") || can(user, "courses.write.all");
}

export function courseWhere(user: SessionUser): Prisma.CourseWhereInput {
  return seesAllCourses(user) ? {} : { userId: user.id };
}

export function scopedWhere(user: SessionUser, extra: Prisma.CourseWhereInput = {}): Prisma.CourseWhereInput {
  return { AND: [courseWhere(user), extra] };
}

export function filterWhere(filters: CourseFilters): Prisma.CourseWhereInput {
  const where: Prisma.CourseWhereInput = {};
  if (filters.q) {
    where.OR = [
      { title: { contains: filters.q } },
      { place: { contains: filters.q } },
      { sponsor: { contains: filters.q } },
    ];
  }
  if (filters.place) where.place = { contains: filters.place };
  const openedOn: Prisma.DateTimeFilter = {};
  const from = filters.from ? parseDay(filters.from) : null;
  const to = filters.to ? parseDay(filters.to) : null;
  if (from) openedOn.gte = from;
  if (to) openedOn.lte = to;
  if (from || to) where.openedOn = openedOn;
  if (filters.band === "short") {
    where.filing = { not: "" };
    where.filedPercent = { lt: 100 };
  }
  if (filters.band === "met") where.filedPercent = 100;
  if (filters.band === "over") where.overRequired = true;
  if (filters.band === "open") where.filing = "";
  return where;
}

export function canEditCourse(user: SessionUser, ownerId: string) {
  if (canWriteAll(user)) return true;
  return can(user, "courses.write.own") && user.id === ownerId;
}

export function canViewCourse(user: SessionUser, ownerId: string) {
  if (seesAllCourses(user)) return true;
  return can(user, "courses.read.own") && user.id === ownerId;
}

export async function resolveOwnerId(actor: SessionUser, requested: string) {
  if (!canWriteAll(actor)) return actor.id;
  const id = requested || actor.id;
  const owner = await prisma.user.findFirst({ where: { id, active: true } });
  return owner?.id ?? null;
}

export async function activePeople() {
  return prisma.user.findMany({
    where: { active: true },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
}

export const courseInclude = {
  user: { select: { name: true, email: true } },
  _count: { select: { sessions: true } },
} as const;
