import type { Metadata } from "next";
import { BlogForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  const actor = await requirePermission("blog.write");
  return (
    <div className="stack">
      <h1>New journal post</h1>
      <BlogForm post={{ id: "", title: "", slug: "", excerpt: "", content: "", authorName: actor.name, published: false }} />
    </div>
  );
}
