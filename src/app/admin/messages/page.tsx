import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Messages" };

export default async function MessagesPage() {
  await requirePermission("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Messages</p>
        <h1>Contact form</h1>
        <p className="lede">Stored on this install. No email is sent when someone writes.</p>
      </div>
      {messages.length === 0 ? <p className="panel">No messages yet.</p> : null}
      {messages.map((message) => (
        <article className="panel" key={message.id}>
          <h2>
            <Link href={`/admin/messages/${message.id}`}>{message.subject}</Link>
          </h2>
          <p className="muted small">
            {message.name} · {message.email} · {formatDayTime(message.createdAt)}
          </p>
          <p>{message.message.slice(0, 180)}</p>
        </article>
      ))}
    </div>
  );
}
