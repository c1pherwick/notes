import type { Metadata } from "next";

export const metadata: Metadata = { title: "Content Admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <main className="min-h-dvh bg-background">{children}</main>;
}