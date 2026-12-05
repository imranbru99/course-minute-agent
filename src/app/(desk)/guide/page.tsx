import type { Metadata } from "next";
import { courseEnabled, publicBrand } from "@/lib/settings";

export const metadata: Metadata = { title: "Guide" };

export default async function GuidePage() {
  const [enabled, brand] = await Promise.all([courseEnabled(), publicBrand()]);
  return (
    <article className="prose">
      <p className="kicker">Guide</p>
      <h1>How to use {brand.ledgerName}</h1>
      <p>courseEnabled is {enabled ? "on" : "off"} right now.</p>
      <h2>1. Open the course</h2>
      <p>Write a title and the whole minutes the course requires. Place and sponsor are optional labels for the roster.</p>
      <h2>2. Log sittings</h2>
      <p>Each session is a past or present day and at least one minute. Saving adds those minutes to the raw sum at once.</p>
      <h2>3. Let COURSE_PCT file</h2>
      <p>
        The sentence waits for the job. An admin or a staff member runs it from the office, or someone runs npm run jobs
        on the machine that holds the database. The seeded Safety briefing is already filed: 45 of 60, 75 percent.
      </p>
      <h2>4. Read the bands</h2>
      <p>Still short is under 100 in the sentence. Minute met is 100. Past the minute means the raw sum exceeded the requirement, cap or no cap.</p>
    </article>
  );
}
