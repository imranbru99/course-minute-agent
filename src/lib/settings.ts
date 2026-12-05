import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function courseEnabled() {
  return (await getSetting("courseEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, ledgerName] = await Promise.all([
    getSetting("companyName", "Course Minute"),
    getSetting("supportEmail", "hello@courseminute.test"),
    getSetting("ledgerName", "Course minute ledger"),
  ]);
  return { companyName, supportEmail, ledgerName };
}
