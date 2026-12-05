import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { markNotice } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Notices" };

export default async function NoticesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await requireUser();
  const query = await searchParams;
  const notices = await prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">Notices</p>
          <h1>Filed sentences, kept here.</h1>
          <p className="lede">A notice appears when COURSE_PCT writes a new line and your account asks for one. Nothing is emailed.</p>
        </div>
        <form action={markNotice}>
          <input type="hidden" name="id" value="all" />
          <button className="btn" type="submit">
            Mark all read
          </button>
        </form>
      </div>
      <Flash query={query} />
      {notices.length === 0 ? <p className="panel">No notices yet.</p> : null}
      {notices.map((notice) => (
        <article className="panel" key={notice.id}>
          <h2>{notice.title}</h2>
          <p>{notice.body}</p>
          <p className="muted small">
            {formatDayTime(notice.createdAt)} · {notice.read ? "Read" : "Unread"}
          </p>
          {notice.read ? null : (
            <form action={markNotice}>
              <input type="hidden" name="id" value={notice.id} />
              <button className="btn btn-ghost" type="submit">
                Mark read
              </button>
            </form>
          )}
        </article>
      ))}
    </div>
  );
}
