import type { Metadata } from "next";
import Link from "next/link";
import { formatDay } from "@/lib/format";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on whole minutes, the hundred cap, and the courseEnabled flag.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({ where: { published: true }, orderBy: { publishedAt: "desc" } });
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Journal</p>
        <h1>Notes from the minute bar.</h1>
        <p>These posts explain the filing rule in plain language. They are stored in the database and can be edited from the office.</p>
      </div>
      {posts.length === 0 ? <p className="panel">No published posts yet.</p> : null}
      {posts.map((post) => (
        <section className="panel" key={post.id}>
          <p className="muted small">
            {formatDay(post.publishedAt)} · {post.authorName}
          </p>
          <h2>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h2>
          <p>{post.excerpt}</p>
        </section>
      ))}
    </article>
  );
}
