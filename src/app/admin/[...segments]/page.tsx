import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/store";
import { isAdmin } from "@/lib/auth";
import { AdminLoginForm } from "@/app/admin/_components/admin-login";
import AdminDashboard from "@/app/admin/_components/admin-dashboard";
import { findClassBySlugOrId, findStreamBySlugOrId, findSubjectBySlugOrId, findChapterBySlugOrId } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Content Admin", robots: { index: false, follow: false } };

export default async function AdminSegmentPage({ params }: PageProps<"/admin/[...segments]">) {
  const admin = await isAdmin();
  if (!admin) return <AdminLoginForm />;

  const content = await getContent();
  const { segments } = await params;
  const [classSlug, streamSlug, subjectSlug, chapterSlug] = segments;

  // Validate each segment exists (accept both slug and raw ID for backward compat)
  const cls = classSlug ? findClassBySlugOrId(content.classes, classSlug) : undefined;
  if (classSlug && !cls) notFound();
  const stream = streamSlug && cls ? findStreamBySlugOrId(content.streams.filter((s) => s.classId === cls.id), streamSlug) : undefined;
  if (streamSlug && !stream) notFound();
  const subject = subjectSlug && cls ? findSubjectBySlugOrId(content.subjects.filter((s) => s.classId === cls.id), subjectSlug) : undefined;
  if (subjectSlug && !subject) notFound();
  const chapter = chapterSlug && subject ? findChapterBySlugOrId(content.chapters.filter((c) => c.subjectId === subject.id), chapterSlug) : undefined;
  if (chapterSlug && !chapter) notFound();
  if (segments.length > 4) notFound();

  return <AdminDashboard />;
}
