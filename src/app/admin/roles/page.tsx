import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata: Metadata = { title: "Roles" };

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({ include: { permissions: true, _count: { select: { users: true } } }, orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Roles</p>
        <h1>ADMIN, STAFF, USER</h1>
        <p className="lede">Names stay fixed. An admin can change the description and the permissions. Staff cannot save this screen.</p>
      </div>
      <div className="grid-3">
        {roles.map((role) => (
          <Link className="panel" key={role.id} href={`/admin/roles/${role.id}`} style={{ textDecoration: "none" }}>
            <h2>{role.name}</h2>
            <p>{role.description}</p>
            <p className="small muted">
              {role._count.users} people · {role.permissions.length} permissions
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
