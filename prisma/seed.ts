import "../src/lib/load-env";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { COURSE_PCT, filedLine, rawWholePercent } from "../src/lib/course-pct";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";
import { POSTS } from "./journal";

const prisma = new PrismaClient();

function day(iso: string) {
  return new Date(`${iso}T12:00:00.000Z`);
}

function filed(done: number, required: number) {
  return {
    rawMinutes: done,
    rawPercent: rawWholePercent(done, required),
    filedPercent: COURSE_PCT(done, required),
    filing: filedLine(done, required),
    overRequired: done > required,
  };
}

async function main() {
  if (filedLine(45, 60) !== "45 of 60, 75 percent" || COURSE_PCT(45, 60) !== 75) {
    throw new Error("COURSE_PCT must file 45 of 60 as 75 percent.");
  }
  if (filedLine(55, 40) !== "55 of 40, 100 percent" || COURSE_PCT(55, 40) !== 100 || rawWholePercent(55, 40) !== 138) {
    throw new Error("COURSE_PCT must cap 55 of 40 at 100 and keep the uncapped percent at 138.");
  }

  await prisma.rolePermission.deleteMany();
  await prisma.session.deleteMany();
  await prisma.course.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.job.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();

  await prisma.permission.createMany({
    data: PERMISSIONS.map((permission) => ({ ...permission })),
  });
  const permissions = await prisma.permission.findMany();
  const byKey = new Map(permissions.map((permission) => [permission.key, permission.id]));

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Yard office. Can edit roles, delete accounts, and run COURSE_PCT.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Works every course ledger and the journal. Cannot edit roles or delete accounts.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Opens courses and logs sessions on their own ledger.",
    },
  });

  async function grant(roleId: string, keys: readonly string[]) {
    await prisma.rolePermission.createMany({
      data: keys.map((key) => ({ roleId, permissionId: byKey.get(key)! })),
    });
  }

  const allKeys = PERMISSIONS.map((permission) => permission.key);
  await grant(adminRole.id, allKeys);
  await grant(
    staffRole.id,
    allKeys.filter((key) => !STAFF_EXCLUDED.includes(key)),
  );
  await grant(userRole.id, USER_PERMISSIONS);

  const password = async (plain: string) => bcrypt.hash(plain, 10);
  const helen = await prisma.user.create({
    data: {
      name: "Helen Voss",
      email: "admin@courseminute.test",
      passwordHash: await password("Admin12345!"),
      phone: "555-0140",
      address: "Yard office, east stair",
      roleId: adminRole.id,
    },
  });
  const marcus = await prisma.user.create({
    data: {
      name: "Marcus Hale",
      email: "staff@courseminute.test",
      passwordHash: await password("Staff12345!"),
      phone: "555-0148",
      address: "Control room desk",
      roleId: staffRole.id,
    },
  });
  const priya = await prisma.user.create({
    data: {
      name: "Priya Sen",
      email: "user@courseminute.test",
      passwordHash: await password("User12345!"),
      phone: "555-0162",
      address: "North yard hut",
      roleId: userRole.id,
    },
  });

  const safety = await prisma.course.create({
    data: {
      userId: priya.id,
      title: "Safety briefing",
      requiredMinutes: 60,
      place: "North yard hut",
      sponsor: "Site induction",
      openedOn: day("2026-11-02"),
      ...filed(45, 60),
      sessions: {
        create: [
          { minutes: 25, satOn: day("2026-11-03"), note: "Opening talk" },
          { minutes: 20, satOn: day("2026-11-05"), note: "Walk the exits" },
        ],
      },
    },
  });

  await prisma.course.create({
    data: {
      userId: priya.id,
      title: "Spill kit drill",
      requiredMinutes: 25,
      place: "Chemical store",
      sponsor: "Environment",
      openedOn: day("2026-11-10"),
      ...filed(10, 25),
      sessions: { create: [{ minutes: 10, satOn: day("2026-11-12"), note: "Locate the kit" }] },
    },
  });

  await prisma.course.create({
    data: {
      userId: priya.id,
      title: "Visitor escort brief",
      requiredMinutes: 15,
      place: "Gatehouse",
      sponsor: "Security",
      openedOn: day("2026-11-16"),
      ...filed(15, 15),
      sessions: { create: [{ minutes: 15, satOn: day("2026-11-18"), note: "Gate script" }] },
    },
  });

  await prisma.course.create({
    data: {
      userId: priya.id,
      title: "Toolbox talk",
      requiredMinutes: 20,
      place: "North yard hut",
      sponsor: "Site induction",
      openedOn: day("2026-12-01"),
      ...filed(8, 20),
      sessions: { create: [{ minutes: 8, satOn: day("2026-12-02"), note: "Loose boards on the ramp" }] },
    },
  });

  const night = await prisma.course.create({
    data: {
      userId: marcus.id,
      title: "Night shift handover",
      requiredMinutes: 40,
      place: "Control room",
      sponsor: "Operations",
      openedOn: day("2026-11-19"),
      rawMinutes: 55,
      overRequired: true,
      filing: "",
      sessions: {
        create: [
          { minutes: 25, satOn: day("2026-11-20"), note: "First half" },
          { minutes: 30, satOn: day("2026-11-21"), note: "Handover board" },
        ],
      },
    },
  });

  await prisma.course.create({
    data: {
      userId: helen.id,
      title: "Fire warden refresher",
      requiredMinutes: 90,
      place: "Training room B",
      sponsor: "Emergency",
      openedOn: day("2026-10-12"),
      ...filed(90, 90),
      sessions: {
        create: [
          { minutes: 40, satOn: day("2026-10-14"), note: "Alarms" },
          { minutes: 50, satOn: day("2026-10-16"), note: "Wardens" },
        ],
      },
    },
  });

  await prisma.job.create({
    data: {
      type: "COURSE_PCT",
      payload: JSON.stringify({ courseId: safety.id }),
      status: "completed",
      result: "COURSE_PCT filed 45 of 60, 75 percent. Raw sum stored: 45.",
      attempts: 1,
      createdById: helen.id,
      runAt: day("2026-11-05"),
    },
  });
  await prisma.job.create({
    data: {
      type: "COURSE_PCT",
      payload: JSON.stringify({ courseId: night.id }),
      status: "pending",
      createdById: marcus.id,
      runAt: day("2026-11-21"),
    },
  });

  await prisma.notification.create({
    data: {
      userId: priya.id,
      title: "Still short",
      body: "2026-11-02 · Safety briefing · 45 of 60, 75 percent. Raw sum stored: 45. The sentence percent is the whole percent of required minutes. This is a record of minutes typed into the ledger. It is not a certificate.",
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Course Minute" },
      { key: "supportEmail", value: "hello@courseminute.test" },
      { key: "ledgerName", value: "Course minute ledger" },
      { key: "courseEnabled", value: "true" },
    ],
  });

  await prisma.blogPost.createMany({
    data: POSTS.map((post) => ({ ...post })),
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Lena Ortiz",
        role: "Induction lead, North yard",
        quote: "We stopped arguing about whether the briefing was finished. Forty-five of sixty is a sentence the whole hut can read.",
        sortOrder: 1,
      },
      {
        name: "Chris Adeyemi",
        role: "Shift coordinator",
        quote: "The handover ran long. The sentence says 100 percent, and the raw sum still shows the extra minutes.",
        sortOrder: 2,
      },
      {
        name: "Farah Quill",
        role: "Training clerk",
        quote: "I download the CSV for the week I need. Nothing is emailed, and I do not rebuild the sheet by hand.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Notebook",
        price: "$0",
        period: "listed",
        description: "A personal ledger for your own courses and sessions.",
        features: "Own courses\nCOURSE_PCT on your rows\nCSV of your ledger\nLight paper and graphite",
        sortOrder: 1,
      },
      {
        name: "Yard desk",
        price: "$18",
        period: "per month, listed",
        description: "Staff tools for every course on the install. Not charged here.",
        features: "Every course\nRun COURSE_PCT\nJournal edits\nNo role editor and no account deletion",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Yard office",
        price: "$42",
        period: "per month, listed",
        description: "The admin desk, including roles and account removal. Not charged here.",
        features: "Everything on the yard desk\nEdit roles\nDelete accounts\ncourseEnabled switch",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Graphite mark",
        path: "/mark.svg",
        mime: "image/svg+xml",
        note: "Square mark with a copper minute bar. Shipped in public/. Not an upload.",
      },
      {
        name: "Forty-five of sixty",
        path: "/minute.svg",
        mime: "image/svg+xml",
        note: "Wide copper bar for the seeded safety briefing ratio.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Lena Ortiz",
      email: "lena.ortiz@northyard.test",
      subject: "Safety briefing sentence",
      message: "Please leave the seeded Safety briefing as 45 of 60, 75 percent. We use that line when we show a new coordinator the desk.",
      userId: priya.id,
    },
  });

  await prisma.auditLog.create({
    data: {
      actorId: helen.id,
      action: "seed",
      entity: "Course",
      entityId: safety.id,
      detail:
        "Seeded Course Minute. Safety briefing required 60, sessions 25 and 20, raw sum 45, filed line 45 of 60, 75 percent. courseEnabled is on. One COURSE_PCT job is waiting on Night shift handover.",
    },
  });

  const check = await prisma.course.findFirst({
    where: { title: "Safety briefing" },
    include: { sessions: true },
  });
  const minutes = check?.sessions.map((session) => session.minutes).sort((a, b) => a - b) ?? [];
  const flag = await prisma.setting.findUnique({ where: { key: "courseEnabled" } });
  const pending = await prisma.job.count({ where: { type: "COURSE_PCT", status: "pending" } });
  if (
    !check ||
    check.requiredMinutes !== 60 ||
    check.rawMinutes !== 45 ||
    check.filing !== "45 of 60, 75 percent" ||
    check.filedPercent !== 75 ||
    minutes.join(",") !== "20,25" ||
    flag?.value !== "true" ||
    pending !== 1
  ) {
    throw new Error("Seed failed to store Safety briefing as 45 of 60, 75 percent with courseEnabled on.");
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
