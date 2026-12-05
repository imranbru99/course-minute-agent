import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export const metadata: Metadata = { title: "Permissions" };

export default async function PermissionsPage() {
  await requireDesk();
  const permissions = await prisma.permission.findMany({
    orderBy: { key: "asc" },
    include: { roles: { include: { role: true } } },
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Permissions</p>
        <h1>What each key allows</h1>
        <p className="lede">ADMIN is allowed every action by role name. STAFF is refused role edits and user deletion in the server action even if a key were added here.</p>
      </div>
      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>Key</th>
              <th>Meaning</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>
                  <strong>{permission.name}</strong>
                  <div className="muted small">{permission.description}</div>
                </td>
                <td>{permission.roles.map((row) => row.role.name).join(", ") || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
