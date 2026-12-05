import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { AccountForm } from "@/components/forms";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Account" };

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  return (
    <div className="stack">
      <div>
        <p className="kicker">Account</p>
        <h1>Notices and password</h1>
        <p className="lede">The theme toggle in the bar is stored in this browser, not on the account.</p>
      </div>
      <Flash query={await searchParams} />
      <AccountForm notifyOnFiling={user.notifyOnFiling} />
    </div>
  );
}
