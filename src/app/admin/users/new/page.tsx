import type { Metadata } from "next";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "New account" };

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">People</p>
        <h1>New account</h1>
      </div>
      <UserForm roles={roles} actorIsAdmin={isAdmin(actor)} />
    </div>
  );
}
