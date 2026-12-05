import { SiteShell } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [brand, user] = await Promise.all([publicBrand(), getSessionUser()]);
  return (
    <SiteShell company={brand.companyName} supportEmail={brand.supportEmail} user={user}>
      {children}
    </SiteShell>
  );
}
