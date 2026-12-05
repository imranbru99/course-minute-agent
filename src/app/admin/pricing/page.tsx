import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export const metadata: Metadata = { title: "Pricing copy" };

export default async function AdminPricingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  await requirePermission("content.write");
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <div>
        <p className="kicker">Pricing</p>
        <h1>Listed desks</h1>
        <p className="lede">Copy only. There is no checkout on this install.</p>
      </div>
      <Flash query={await searchParams} />
      {plans.map((plan) => (
        <form action={savePlan} className="panel" key={plan.id}>
          <input type="hidden" name="id" value={plan.id} />
          <div className="form-grid">
            <label className="field">
              <span>Name</span>
              <input name="name" defaultValue={plan.name} />
            </label>
            <label className="field">
              <span>Price</span>
              <input name="price" defaultValue={plan.price} />
            </label>
            <label className="field">
              <span>Period</span>
              <input name="period" defaultValue={plan.period} />
            </label>
            <label className="field">
              <span>Order</span>
              <input name="sortOrder" defaultValue={plan.sortOrder} />
            </label>
          </div>
          <label className="field">
            <span>Description</span>
            <input name="description" defaultValue={plan.description} />
          </label>
          <label className="field">
            <span>Features, one per line</span>
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            <span>Highlight</span>
          </label>
          <button className="btn" type="submit">
            Save plan
          </button>
        </form>
      ))}
      {plans.map((plan) => (
        <form action={deletePlan} key={`del-${plan.id}`}>
          <input type="hidden" name="id" value={plan.id} />
          <button className="btn btn-ghost" type="submit">
            Remove {plan.name}
          </button>
        </form>
      ))}
      <form action={savePlan} className="panel">
        <h2>New plan</h2>
        <div className="form-grid">
          <label className="field">
            <span>Name</span>
            <input name="name" required />
          </label>
          <label className="field">
            <span>Price</span>
            <input name="price" required />
          </label>
          <label className="field">
            <span>Period</span>
            <input name="period" defaultValue="listed" />
          </label>
          <label className="field">
            <span>Order</span>
            <input name="sortOrder" defaultValue={plans.length + 1} />
          </label>
        </div>
        <label className="field">
          <span>Description</span>
          <input name="description" required />
        </label>
        <label className="field">
          <span>Features, one per line</span>
          <textarea name="features" />
        </label>
        <label className="check">
          <input type="checkbox" name="highlighted" />
          <span>Highlight</span>
        </label>
        <button className="btn btn-copper" type="submit">
          Add plan
        </button>
      </form>
    </div>
  );
}
