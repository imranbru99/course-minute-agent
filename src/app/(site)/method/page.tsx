import type { Metadata } from "next";
import { MinuteBar } from "@/components/bits";

export const metadata: Metadata = {
  title: "Method",
  description: "COURSE_PCT files done divided by required as a whole percent and caps that percent at 100 in the sentence.",
};

export default function MethodPage() {
  return (
    <article className="prose">
      <p className="kicker">COURSE_PCT</p>
      <h1>How a sentence is filed.</h1>
      <p>
        Add the minutes from every session. That total is the raw sum, and it is stored on the course. Divide the raw
        sum by the required minutes, multiply by 100, and round to the nearest whole number. That uncapped figure is
        stored as well. The number written inside the sentence is the same figure, unless it is over 100, in which case
        the sentence says 100.
      </p>
      <p>
        <strong>COURSE_PCT = min(100, round(100 × raw sum ÷ required))</strong>
      </p>
      <p>The filed line is the raw sum, the word of, the required minutes, a comma, the capped percent, and the word percent.</p>
      <h2>Safety briefing</h2>
      <p>Required 60. Sessions of 25 and 20. Raw sum 45. 45 ÷ 60 × 100 is 75, already a whole number, and under the cap.</p>
      <p className="filed-line">45 of 60, 75 percent</p>
      <MinuteBar raw={45} required={60} />
      <h2>When the sitting runs long</h2>
      <p>
        Required 40. Sessions of 25 and 30. Raw sum 55. 55 ÷ 40 × 100 is 137.5, which rounds to 138. The sentence caps
        the percent, so the line is 55 of 40, 100 percent. The course still stores 55 and stores 138.
      </p>
      <MinuteBar raw={55} required={40} />
      <h2>When the job runs</h2>
      <p>
        Saving a session stores the raw sum immediately and queues COURSE_PCT. The sentence appears when that job runs,
        from the office button or from <code>npm run jobs</code>. If courseEnabled is off, the job stores the raw sum
        and leaves the sentence untouched.
      </p>
    </article>
  );
}
