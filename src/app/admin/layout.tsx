import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { isAdmin } from "@/lib/auth";
import { AdminProvider } from "@/components/admin/admin-provider";
import "../admin-theme.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Content Admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const admin = await isAdmin();
  if (!admin) {
    return (
      <div data-admin style={{ minHeight: "100vh", background: "var(--md-surface)" }}>
        {children}
      </div>
    );
  }

  const content = await getContent();

  return (
    <div data-admin style={{ minHeight: "100vh", background: "var(--md-surface)" }}>
      <AdminProvider initial={content}>
        {children}
      </AdminProvider>
    </div>
  );
}
