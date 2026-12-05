"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanText } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const phone = cleanText(formData.get("phone"), 40);
  const address = cleanText(formData.get("address"), 180);
  if (name.length < 2) return { error: "Enter the name you want on the ledger." };
  await prisma.user.update({ where: { id: actor.id }, data: { name, phone, address } });
  await writeAudit(actor.id, "profile.update", "User", actor.id, `Updated profile for ${actor.email}.`);
  revalidatePath("/profile");
  revalidatePath("/desk");
  redirect("/profile?saved=1");
}

export async function saveAccount(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const notifyOnFiling = formData.get("notifyOnFiling") === "on";
  const password = String(formData.get("password") || "");
  const current = String(formData.get("current") || "");
  if (password) {
    if (password.length < 8 || password.length > 72) return { error: "A new password must be 8 to 72 characters." };
    const user = await prisma.user.findUnique({ where: { id: actor.id } });
    if (!user) return { error: "Account not found." };
    const match = await bcrypt.compare(current, user.passwordHash);
    if (!match) return { error: "The current password does not match." };
  }
  await prisma.user.update({
    where: { id: actor.id },
    data: {
      notifyOnFiling,
      ...(password ? { passwordHash: await bcrypt.hash(password, 10) } : {}),
    },
  });
  await writeAudit(actor.id, "account.update", "User", actor.id, `Updated account preferences. Notices ${notifyOnFiling ? "on" : "off"}.`);
  revalidatePath("/account");
  redirect("/account?saved=1");
}

export async function markNotice(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  if (id === "all") {
    await prisma.notification.updateMany({ where: { userId: actor.id, read: false }, data: { read: true } });
  } else if (id) {
    await prisma.notification.updateMany({ where: { id, userId: actor.id }, data: { read: true } });
  }
  revalidatePath("/notices");
  redirect("/notices?saved=1");
}
