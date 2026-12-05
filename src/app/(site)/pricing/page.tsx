import type { Metadata } from "next";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Listed desks for Course Minute. This install does not take payment.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Pricing</p>
        <h1>Listed desks. No checkout.</h1>
        <p>
          The prices below describe what each desk includes. This copy of Course Minute does not charge a card, open a
          basket, or start a subscription. Ask an admin if you need a role on this install.
        </p>
      </div>
      <div className="grid-3">
        {plans.map((plan) => (
          <section className={`price ${plan.highlighted ? "highlight" : ""}`} key={plan.id}>
            <h2>{plan.name}</h2>
            <p className="stat-num">
              {plan.price} <span className="small">{plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul>
              {plan.features
                .split("\n")
                .filter(Boolean)
                .map((line) => (
                  <li key={line}>{line}</li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
}
