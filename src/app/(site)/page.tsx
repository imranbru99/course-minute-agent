import type { Metadata } from "next";
import Link from "next/link";
import { Disclaimer, FiledSentence, JsonLd, MinuteBar } from "@/components/bits";
import { prisma } from "@/lib/db";
import { publicBrand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Required minutes, logged minutes",
  description:
    "Course Minute files a course as done of required, a whole percent capped at 100, and keeps the raw sum of every logged session.",
};

export default async function HomePage() {
  const [brand, quotes] = await Promise.all([
    publicBrand(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
  ]);
  return (
    <div className="stack">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: brand.companyName,
          applicationCategory: "BusinessApplication",
          description:
            "A ledger of courses measured in required whole minutes and logged session minutes. COURSE_PCT files a capped whole percent.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
      <section className="hero">
        <div>
          <p className="kicker">{brand.ledgerName}</p>
          <h1>A course is a title and a number of minutes.</h1>
          <p className="lede">
            People log sessions. The minutes add up. COURSE_PCT files that sum against the minutes the course requires,
            as a whole percent. The sentence never says more than 100. The raw sum is stored either way.
          </p>
          <div className="row-actions">
            <Link className="btn btn-copper" href="/method">
              Read the method
            </Link>
            <Link className="btn btn-ghost" href="/register">
              Open a ledger
            </Link>
          </div>
        </div>
        <aside className="panel">
          <p className="muted small">Seeded example · Safety briefing</p>
          <FiledSentence filing="45 of 60, 75 percent" rawMinutes={45} requiredMinutes={60} rawPercent={75} />
          <MinuteBar raw={45} required={60} label="Safety briefing, 45 of 60 minutes" />
          <p className="small">Two sessions, 25 and 20. Required 60. The copper bar stops short of the tick.</p>
        </aside>
      </section>
      <section className="grid-3">
        <article className="panel">
          <h2>Name the course</h2>
          <p>Give it a title, a place, a sponsor, and the whole minutes it requires. Sixty for a briefing. Fifteen for a gatehouse talk.</p>
        </article>
        <article className="panel">
          <h2>Log the sessions</h2>
          <p>Each sitting is a date and a whole number of minutes. The raw sum updates as soon as you save. It is not rounded and it is not trimmed.</p>
        </article>
        <article className="panel">
          <h2>File the sentence</h2>
          <p>COURSE_PCT writes “45 of 60, 75 percent”. If the raw sum passes the requirement, the sentence still says 100 percent.</p>
        </article>
      </section>
      <section className="panel">
        <h2>What this desk does not do</h2>
        <Disclaimer />
        <p>
          The only flag with course in its name is <strong>courseEnabled</strong>. On, the job writes the sentence. Off,
          the job skips the sentence and the raw sum still stays. <Link href="/boundaries">Boundaries</Link>.
        </p>
      </section>
      {quotes.length ? (
        <section className="grid-3">
          {quotes.map((quote) => (
            <blockquote className="quote" key={quote.id}>
              <p>“{quote.quote}”</p>
              <footer className="small">
                {quote.name}, {quote.role}
              </footer>
            </blockquote>
          ))}
        </section>
      ) : null}
    </div>
  );
}
