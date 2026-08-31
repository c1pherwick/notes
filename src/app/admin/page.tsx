import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { isAdmin } from "@/lib/auth";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Content Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const admin = await isAdmin();
  if (!admin) {
    return <AdminLogin />;
  }
  const content = await getContent();
  return <AdminDashboard initial={content} />;
}