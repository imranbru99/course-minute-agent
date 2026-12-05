import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteQuote, saveQuote } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Quotes" };

export default async function QuotesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Quotes</p>
        <h1>Lines on the home page</h1>
      </div>
      <Flash query={await searchParams} />
      {quotes.map((quote) => (
        <form action={saveQuote} className="panel" key={quote.id}>
          <input type="hidden" name="id" value={quote.id} />
          <div className="form-grid">
            <label className="field">
              <span>Name</span>
              <input name="name" defaultValue={quote.name} />
            </label>
            <label className="field">
              <span>Role</span>
              <input name="role" defaultValue={quote.role} />
            </label>
            <label className="field">
              <span>Order</span>
              <input name="sortOrder" defaultValue={quote.sortOrder} />
            </label>
          </div>
          <label className="field">
            <span>Quote</span>
            <textarea name="quote" defaultValue={quote.quote} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={quote.published} />
            <span>Published</span>
          </label>
          <div className="row-actions">
            <button className="btn" type="submit">
              Save quote
            </button>
          </div>
        </form>
      ))}
      {quotes.map((quote) => (
        <form action={deleteQuote} key={`del-${quote.id}`}>
          <input type="hidden" name="id" value={quote.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {quote.name}
          </button>
        </form>
      ))}
      <form action={saveQuote} className="panel">
        <h2>New quote</h2>
        <div className="form-grid">
          <label className="field">
            <span>Name</span>
            <input name="name" required />
          </label>
          <label className="field">
            <span>Role</span>
            <input name="role" required />
          </label>
          <label className="field">
            <span>Order</span>
            <input name="sortOrder" defaultValue={quotes.length + 1} />
          </label>
        </div>
        <label className="field">
          <span>Quote</span>
          <textarea name="quote" required />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          <span>Published</span>
        </label>
        <button className="btn btn-copper" type="submit">
          Add quote
        </button>
      </form>
    </div>
  );
}
