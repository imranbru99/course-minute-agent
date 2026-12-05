import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { ProfileForm } from "@/components/forms";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  return (
    <div className="stack">
      <div>
        <p className="kicker">Profile</p>
        <h1>{user.name}</h1>
        <p className="lede">
          {user.email} · {user.role}
        </p>
      </div>
      <Flash query={query} />
      <ProfileForm name={user.name} phone={user.phone} address={user.address} />
    </div>
  );
}
