import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Message" };

export default async function MessagePage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("messages.read");
  const { id } = await params;
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <article className="prose">
      <p className="kicker">Message</p>
      <h1>{message.subject}</h1>
      <p className="muted">
        {message.name} · {message.email} · {formatDayTime(message.createdAt)}
      </p>
      {message.message.split(/\n\n+/).map((part) => (
        <p key={part.slice(0, 40)}>{part}</p>
      ))}
      <p>
        <Link href="/admin/messages">All messages</Link>
      </p>
    </article>
  );
}
