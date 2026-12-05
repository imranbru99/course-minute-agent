import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Open a ledger",
  description: "Register a Course Minute account. New accounts are members.",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <article className="grid-2">
      <div>
        <p className="kicker">Register</p>
        <h1>Start with your own courses.</h1>
        <p className="lede">A new account is USER. An admin can change that later. Staff cannot.</p>
        <RegisterForm />
        <p>
          Already have a desk? <Link href="/login">Sign in</Link>.
        </p>
      </div>
      <aside className="panel">
        <h2>What you get</h2>
        <p>You can name courses, set required minutes, log sessions, read COURSE_PCT after the job runs, and download your own CSV.</p>
      </aside>
    </article>
  );
}
