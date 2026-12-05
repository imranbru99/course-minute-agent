import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Account" };

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const [person, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!person) notFound();
  const admin = isAdmin(actor);
  return (
    <div className="stack">
      <div>
        <p className="kicker">{person.role.name}</p>
        <h1>{person.name}</h1>
      </div>
      <Flash query={await searchParams} />
      <UserForm
        actorIsAdmin={admin}
        roles={roles}
        user={{
          id: person.id,
          name: person.name,
          email: person.email,
          phone: person.phone,
          address: person.address,
          roleId: person.roleId,
          active: person.active,
          notifyOnFiling: person.notifyOnFiling,
        }}
      />
      {admin ? (
        <form action={deleteUser} className="panel">
          <h2>Delete account</h2>
          <p>Removes the person and their courses. Staff cannot do this, even with a crafted request.</p>
          <input type="hidden" name="id" value={person.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            <span>Confirm deletion</span>
          </label>
          <button className="btn btn-danger" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="panel">Staff cannot delete users. The server action refuses the request.</p>
      )}
    </div>
  );
}
