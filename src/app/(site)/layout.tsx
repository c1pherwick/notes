import { SiteHeader } from "@/app/(site)/_components/site-header";
import { SiteFooter } from "@/app/(site)/_components/site-footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
