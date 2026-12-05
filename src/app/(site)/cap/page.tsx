import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "The hundred cap",
  description: "The filed sentence never shows a percent above 100. The raw sum of minutes is stored without that cap.",
};

export default function CapPage() {
  return (
    <article className="prose">
      <p className="kicker">Cap</p>
      <h1>One hundred in the sentence. The minutes stay whole.</h1>
      <p>
        A percent over 100 is a true description of extra time, and it is a poor label for a course that has already
        met its requirement. Course Minute keeps both facts. The sentence uses the cap. The raw sum does not.
      </p>
      <p>
        Forty-five against sixty files 75. Fifty-five against forty files 100 in the sentence and keeps 55 on the
        course. A course that lands exactly on its requirement, such as 15 of 15, also files 100 percent, and it is not
        marked past the minute because the raw sum did not exceed the requirement.
      </p>
      <p>
        Lists on the desk separate those cases. Still short means a filed percent under 100. Minute met means the
        sentence says 100. Past the minute means the raw sum is greater than the required minutes, whether or not the
        sentence has been filed yet.
      </p>
      <p>
        <Link href="/method">The method</Link> shows the rounding. One minute of a three-minute course is 33 percent.
        Two of three is 67 percent.
      </p>
    </article>
  );
}
