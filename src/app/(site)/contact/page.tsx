import type { Metadata } from "next";
import { Flash } from "@/components/bits";
import { ContactForm } from "@/components/forms";
import { one } from "@/lib/format";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to the Course Minute desk. Messages are stored. No email is sent.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = await searchParams;
  const [brand, user] = await Promise.all([publicBrand(), getSessionUser()]);
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">Contact</p>
        <h1>Write to the desk.</h1>
        <p>
          Messages are stored for an admin to read. This install does not send email. The support address on file is{" "}
          {brand.supportEmail}. The publisher is Imran Ahmed, me@imrandev.bd, GitHub{" "}
          <a href="https://github.com/imranbru99">imranbru99</a>.
        </p>
      </div>
      <Flash query={query} />
      {one(query.saved) ? <p className="ok">The message is stored. Nobody was emailed.</p> : <ContactForm name={user?.name} email={user?.email} />}
    </article>
  );
}
