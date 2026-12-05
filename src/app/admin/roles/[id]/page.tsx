import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export const metadata: Metadata = { title: "Role" };

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const held = new Set(role.permissions.map((row) => row.permissionId));
  const admin = isAdmin(actor);
  return (
    <div className="stack">
      <div>
        <p className="kicker">Role</p>
        <h1>{role.name}</h1>
      </div>
      <Flash query={await searchParams} />
      {admin ? (
        <form action={saveRole} className="panel">
          <input type="hidden" name="id" value={role.id} />
          <label className="field">
            <span>Description</span>
            <textarea name="description" defaultValue={role.description} required minLength={8} />
          </label>
          {permissions.map((permission) => (
            <label className="check" key={permission.id}>
              <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={held.has(permission.id)} />
              <span>
                <strong>{permission.name}</strong> — {permission.description}
              </span>
            </label>
          ))}
          <button className="btn btn-copper" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div className="panel">
          <p>Staff cannot edit roles. The server action refuses a save, including a request built outside this form.</p>
          <ul>
            {permissions
              .filter((permission) => held.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>{permission.name}</li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
