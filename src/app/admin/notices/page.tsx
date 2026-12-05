import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "All notices" };

export default async function AdminNoticesPage() {
  await requirePermission("notices.read");
  const notices = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: { select: { email: true, name: true } } },
    take: 80,
  });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Notices</p>
        <h1>Across accounts</h1>
      </div>
      {notices.length === 0 ? <p className="panel">No notices yet.</p> : null}
      {notices.map((notice) => (
        <article className="panel" key={notice.id}>
          <h2>{notice.title}</h2>
          <p>{notice.body}</p>
          <p className="muted small">
            {notice.user.name} · {notice.user.email} · {formatDayTime(notice.createdAt)} · {notice.read ? "Read" : "Unread"}
          </p>
        </article>
      ))}
    </div>
  );
}
