import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Media register" };

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const assets = await prisma.mediaAsset.findMany({ orderBy: { createdAt: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Media</p>
        <h1>Path register</h1>
        <p className="lede">Rows point at files already in the project. There is no upload.</p>
      </div>
      <Flash query={await searchParams} />
      {assets.map((asset) => (
        <form action={saveMedia} className="panel" key={asset.id}>
          <input type="hidden" name="id" value={asset.id} />
          <div className="form-grid">
            <label className="field">
              <span>Name</span>
              <input name="name" defaultValue={asset.name} />
            </label>
            <label className="field">
              <span>Path</span>
              <input name="path" defaultValue={asset.path} />
            </label>
            <label className="field">
              <span>MIME</span>
              <input name="mime" defaultValue={asset.mime} />
            </label>
          </div>
          <label className="field">
            <span>Note</span>
            <input name="note" defaultValue={asset.note} />
          </label>
          <button className="btn" type="submit">
            Save row
          </button>
        </form>
      ))}
      {assets.map((asset) => (
        <form action={deleteMedia} key={`del-${asset.id}`}>
          <input type="hidden" name="id" value={asset.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {asset.name}
          </button>
        </form>
      ))}
      <form action={saveMedia} className="panel">
        <h2>Register a path</h2>
        <div className="form-grid">
          <label className="field">
            <span>Name</span>
            <input name="name" required />
          </label>
          <label className="field">
            <span>Path</span>
            <input name="path" placeholder="/mark.svg" required />
          </label>
          <label className="field">
            <span>MIME</span>
            <input name="mime" defaultValue="image/svg+xml" />
          </label>
        </div>
        <label className="field">
          <span>Note</span>
          <input name="note" />
        </label>
        <button className="btn btn-copper" type="submit">
          Add row
        </button>
      </form>
    </div>
  );
}
