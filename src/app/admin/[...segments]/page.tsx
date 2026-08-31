import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/store";
import { isAdmin } from "@/lib/auth";
import { AdminLogin } from "@/components/admin/admin-login";
import { AdminDashboard } from "@/components/admin/admin-dashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Content Admin",
  robots: { index: false, follow: false },
};

// /admin/{classId}/{subjectId}/{chapterId} — the admin panel is URL-driven:
// each level of the drill-down is a real path. Invalid chains 404.
export default async function AdminSegmentPage({
  params,
}: PageProps<"/admin/[...segments]">) {
  const admin = await isAdmin();
  if (!admin) {
    return <AdminLogin />;
  }
  const content = await getContent();
  const { segments } = await params;

  const [classId = "", subjectId = "", chapterId = ""] = segments;
  const cls = content.classes.find((c) => c.id === classId);
  const subject = cls
    ? content.subjects.find((s) => s.id === subjectId && s.classId === cls.id)
    : null;
  const chapter = subject
    ? content.chapters.find((c) => c.id === chapterId && c.subjectId === subject.id)
    : null;

  if (classId && !cls) notFound();
  if (subjectId && !subject) notFound();
  if (chapterId && !chapter) notFound();
  if (segments.length > 3) notFound();

  return <AdminDashboard initial={content} />;
}