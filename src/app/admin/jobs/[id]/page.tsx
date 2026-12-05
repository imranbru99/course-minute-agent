import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatDayTime } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Job" };

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <article className="stack">
      <Flash query={await searchParams} />
      <div>
        <p className="kicker">{job.type}</p>
        <h1>{job.status}</h1>
        <p className="muted">
          Created {formatDayTime(job.createdAt)} by {job.createdBy?.email || "the seed"} · attempts {job.attempts}
        </p>
      </div>
      <section className="panel">
        <h2>Payload</h2>
        <p>{job.payload}</p>
        <h2>Result</h2>
        <p>{job.result || "No result yet."}</p>
        {job.lastError ? (
          <>
            <h2>Last error</h2>
            <p>{job.lastError}</p>
          </>
        ) : null}
      </section>
      <Link href="/admin/jobs">Back to the queue</Link>
    </article>
  );
}
