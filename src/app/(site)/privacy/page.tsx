import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Course Minute stores about accounts, courses, sessions, and messages.",
};

export default function PrivacyPage() {
  return (
    <article className="prose">
      <p className="kicker">Privacy</p>
      <h1>What stays on this install.</h1>
      <p>
        An account stores a name, email, password hash, optional phone and address, a role, and whether you want a
        notice when a sentence is filed. The password is hashed with bcrypt. The session cookie is httpOnly, signed
        with HS256, and holds the account id, email, and role. It is not readable to page scripts.
      </p>
      <p>
        A course stores a title, required minutes, place, sponsor, open day, the raw sum of sessions, the uncapped
        whole percent, the capped percent, and the filed sentence. Sessions store a day, a whole number of minutes, and
        a short note. Contact messages store the words you typed. Nothing on this list is sent to an outside mail
        service. There is no payment record because there is no checkout.
      </p>
      <p>
        Members read their own courses. Staff and admins with the matching permission read every course on this
        install. You can download a CSV of the rows you are allowed to see. An admin can delete an account, which
        removes that person’s courses and sessions. Staff cannot delete accounts.
      </p>
      <p>
        This page describes this application. It is not a legal opinion. If you run Course Minute for other people, you
        are the one who decides the lawful basis for the minutes you type in.
      </p>
    </article>
  );
}
