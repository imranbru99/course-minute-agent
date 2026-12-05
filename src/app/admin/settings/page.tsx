import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { getSetting } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("settings.write");
  const [companyName, supportEmail, ledgerName, enabled] = await Promise.all([
    getSetting("companyName", "Course Minute"),
    getSetting("supportEmail", "hello@courseminute.test"),
    getSetting("ledgerName", "Course minute ledger"),
    getSetting("courseEnabled", "true"),
  ]);
  return (
    <div className="stack">
      <div>
        <p className="kicker">Settings</p>
        <h1>Install</h1>
        <p className="lede">courseEnabled lets COURSE_PCT write sentences. Off, the job skips the sentence and the raw sum still updates when sessions are saved.</p>
      </div>
      <Flash query={await searchParams} />
      <form action={saveSettings} className="panel">
        <label className="field">
          <span>Company name</span>
          <input name="companyName" defaultValue={companyName} />
        </label>
        <label className="field">
          <span>Support email</span>
          <input name="supportEmail" type="email" defaultValue={supportEmail} />
        </label>
        <label className="field">
          <span>Ledger name</span>
          <input name="ledgerName" defaultValue={ledgerName} />
        </label>
        <label className="check">
          <input type="checkbox" name="courseEnabled" defaultChecked={enabled === "true"} />
          <span>courseEnabled — let COURSE_PCT write the sentence</span>
        </label>
        <button className="btn btn-copper" type="submit">
          Save settings
        </button>
      </form>
    </div>
  );
}
