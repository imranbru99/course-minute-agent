import type { Metadata } from "next";
import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Journal office" };

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("blog.write");
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="stack">
      <div className="row-actions" style={{ justifyContent: "space-between" }}>
        <div>
          <p className="kicker">Journal</p>
          <h1>Posts</h1>
        </div>
        <Link className="btn btn-copper" href="/admin/blog/new">
          New post
        </Link>
      </div>
      <Flash query={await searchParams} />
      {posts.map((post) => (
        <article className="panel" key={post.id}>
          <h2>
            <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
          </h2>
          <p className="muted small">{post.published ? "Published" : "Draft"} · /blog/{post.slug}</p>
          <p>{post.excerpt}</p>
        </article>
      ))}
    </div>
  );
}
