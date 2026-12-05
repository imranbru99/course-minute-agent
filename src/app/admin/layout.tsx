import type { Metadata } from "next";
import { AdminShell } from "@/components/shells";
import { requireDesk } from "@/server/session";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireDesk();
  return <AdminShell user={user}>{children}</AdminShell>;
}
