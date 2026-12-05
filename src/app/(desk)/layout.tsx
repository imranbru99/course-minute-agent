import type { Metadata } from "next";
import { DeskShell } from "@/components/shells";
import { requireUser } from "@/server/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return <DeskShell user={user}>{children}</DeskShell>;
}
