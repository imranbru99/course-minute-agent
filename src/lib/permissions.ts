export const PERMISSIONS = [
  {
    key: "courses.read.own",
    name: "Read own courses",
    description: "View the signed-in person's courses, sessions, raw sums, and filed sentences.",
  },
  {
    key: "courses.write.own",
    name: "Edit own courses",
    description: "Add courses, log sessions, and remove the signed-in person's own rows.",
  },
  {
    key: "courses.read.all",
    name: "Read every course",
    description: "View courses and sessions for every person on this install.",
  },
  {
    key: "courses.write.all",
    name: "Edit every course",
    description: "Add, update, and remove courses and sessions for any person.",
  },
  {
    key: "users.read",
    name: "Read accounts",
    description: "View the account directory.",
  },
  {
    key: "users.write",
    name: "Edit accounts",
    description: "Create accounts and update names and contact details. Staff cannot edit roles.",
  },
  {
    key: "users.delete",
    name: "Delete accounts",
    description: "Remove an account and its courses. Admins only. Staff server actions refuse this.",
  },
  {
    key: "roles.write",
    name: "Edit roles",
    description: "Change which permissions a role holds. Admins only. Staff server actions refuse this.",
  },
  {
    key: "jobs.read",
    name: "Read jobs",
    description: "View the COURSE_PCT queue.",
  },
  {
    key: "jobs.process",
    name: "Process jobs",
    description: "Run due COURSE_PCT jobs and enqueue a course.",
  },
  {
    key: "settings.write",
    name: "Edit settings",
    description: "Change install settings, including the courseEnabled flag.",
  },
  {
    key: "blog.write",
    name: "Edit the journal",
    description: "Publish and edit journal posts.",
  },
  {
    key: "content.write",
    name: "Edit site content",
    description: "Edit pricing tiers, quotes, and the media register.",
  },
  {
    key: "notices.read",
    name: "Read all notices",
    description: "View in-app notices across accounts.",
  },
  {
    key: "audit.read",
    name: "Read the audit log",
    description: "View the audit trail.",
  },
  {
    key: "export.courses",
    name: "Export every course",
    description: "Download a CSV of every person's courses and sessions.",
  },
  {
    key: "messages.read",
    name: "Read contact messages",
    description: "View messages sent from the public contact form.",
  },
] as const;

export type PermissionKey = (typeof PERMISSIONS)[number]["key"];

export const STAFF_EXCLUDED: PermissionKey[] = ["users.delete", "roles.write"];

export const USER_PERMISSIONS: PermissionKey[] = ["courses.read.own", "courses.write.own"];

export function can(user: { role: string; permissions: string[] }, permission: string) {
  return user.role === "ADMIN" || user.permissions.includes(permission);
}

export function isDeskRole(role: string) {
  return role === "ADMIN" || role === "STAFF";
}

export function isAdmin(user: { role: string }) {
  return user.role === "ADMIN";
}
