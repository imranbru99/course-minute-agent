import type { Metadata } from "next";
import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "People" };

export default async function UsersPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("users.read");
  const people = await prisma.user.findMany({ include: { role: true }, orderBy: { name: "asc" } });
  return (
    <div className="stack">
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">People</p>
          <h1>Accounts</h1>
        </div>
        <Link className="btn btn-copper" href="/admin/users/new">
          New account
        </Link>
      </div>
      <Flash query={await searchParams} />
      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.id}>
                <td>
                  <Link href={`/admin/users/${person.id}`}>{person.name}</Link>
                </td>
                <td>{person.email}</td>
                <td>{person.role.name}</td>
                <td>{person.active ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
