import type { Metadata } from "next";
import { DISCLAIMER } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Course Minute records typed minutes. It does not certify training.",
};

export default function DisclaimerPage() {
  return (
    <article className="prose">
      <p className="kicker">Disclaimer</p>
      <h1>A sentence is not a certificate.</h1>
      <p>{DISCLAIMER}</p>
      <p>
        Safety briefing, spill kit drill, and the other seeded titles are examples of how minutes are counted. They are
        not instructions for how to run those talks, and they are not a claim that anyone is qualified.
      </p>
    </article>
  );
}
