import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { ChapterView } from "@/components/chapter-view";
import { SidebarAd } from "@/components/ads/ad-unit";
import { SITE, titleForChapter, descForChapter, findClassBySlugOrId, findStreamBySlugOrId, findSubjectBySlugOrId, findChapterBySlugOrId, classUrl, streamUrl, subjectUrl, chapterUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: PageProps<"/classes/[classId]/[streamId]/[subjectId]/[chapterId]">,
): Promise<Metadata> {
  const { classId, streamId, subjectId, chapterId } = await props.params;
  const content = await getContent();
  const cls = findClassBySlugOrId(content.classes, classId);
  const stream = findStreamBySlugOrId(content.streams.filter((s) => s.classId === cls?.id), streamId);
  const subject = findSubjectBySlugOrId(content.subjects.filter((s) => s.classId === cls?.id && s.streamId === stream?.id), subjectId);
  const chapter = findChapterBySlugOrId(content.chapters.filter((c) => c.subjectId === subject?.id), chapterId);
  if (!cls || !subject || !chapter) return { title: "Chapter Notes NEB" };
  return {
    title: titleForChapter(chapter.name, subject.name, cls.name, stream?.name),
    description: descForChapter(chapter.name, subject.name, cls.name),
    alternates: { canonical: `${SITE}${chapterUrl(cls, stream ?? { id: streamId, name: "" }, subject, chapter)}` },
    openGraph: { title: titleForChapter(chapter.name, subject.name, cls.name, stream?.name), description: descForChapter(chapter.name, subject.name, cls.name), url: `${SITE}${chapterUrl(cls, stream ?? { id: streamId, name: "" }, subject, chapter)}` },
  };
}

export default async function ChapterPage(
  props: PageProps<"/classes/[classId]/[streamId]/[subjectId]/[chapterId]">,
) {
  const { classId, streamId, subjectId, chapterId } = await props.params;
  const content = await getContent();
  const cls = findClassBySlugOrId(content.classes, classId);
  if (!cls) notFound();
  const stream = findStreamBySlugOrId(content.streams.filter((s) => s.classId === cls.id), streamId);
  if (!stream) notFound();
  const subject = findSubjectBySlugOrId(
    content.subjects.filter((s) => s.classId === cls.id && s.streamId === stream.id),
    subjectId,
  );
  if (!subject) notFound();
  const chapter = findChapterBySlugOrId(
    content.chapters.filter((c) => c.subjectId === subject.id),
    chapterId,
  );
  if (!chapter) notFound();

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link
            href={subjectUrl(cls, stream, subject)}
            className="flex items-center gap-1 rounded-md px-2 py-1 transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Link>
          <span className="text-muted-foreground/50">/</span>
          <Link href="/" className="transition-colors hover:text-primary">Home</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/50" />
          <Link href={classUrl(cls)} className="transition-colors hover:text-primary">{cls.name}</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/50" />
          <Link href={streamUrl(cls, stream)} className="transition-colors hover:text-primary">{stream.name}</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/50" />
          <Link href={subjectUrl(cls, stream, subject)} className="transition-colors hover:text-primary">{subject.name}</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/50" />
          <span className="font-semibold text-foreground">{chapter.name}</span>
        </nav>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: `${chapter.name} - ${subject.name} ${cls.name} NEB Notes`,
              description: chapter.description || `Free ${chapter.name} notes for ${subject.name} ${cls.name} NEB Nepal. Complete notes, MCQs, model questions with answers.`,
              author: { "@type": "Organization", name: "NEB Notes", url: SITE },
              publisher: { "@type": "Organization", name: "NEB Notes", logo: { "@type": "ImageObject", url: `${SITE}/og-image.png` }, url: SITE },
              about: { "@type": "Thing", name: subject.name },
              isPartOf: {
                "@type": "Course",
                name: `${subject.name} ${cls.name} NEB Notes`,
                provider: { "@type": "Organization", name: "NEB Notes" },
                educationalLevel: cls.name,
              },
              mainEntityOfPage: {
                "@type": "WebPage",
                "@id": `${SITE}${chapterUrl(cls, stream, subject, chapter)}`,
              },
              inLanguage: "en",
              isAccessibleForFree: true,
              dateModified: new Date().toISOString(),
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: SITE },
                { "@type": "ListItem", position: 2, name: cls.name, item: `${SITE}${classUrl(cls)}` },
                { "@type": "ListItem", position: 3, name: stream.name, item: `${SITE}${streamUrl(cls, stream)}` },
                { "@type": "ListItem", position: 4, name: subject.name, item: `${SITE}${subjectUrl(cls, stream, subject)}` },
                { "@type": "ListItem", position: 5, name: chapter.name, item: `${SITE}${chapterUrl(cls, stream, subject, chapter)}` },
              ],
            }),
          }}
        />
        <div className="flex gap-8">
          <div className="min-w-0 flex-1">
            <ChapterView content={content} subject={subject} chapter={chapter} classId={cls.id} streamId={stream.id} />
            <section className="mt-8 md-card md-card-filled p-5">
              <h2 className="md-title-medium" style={{ color: "var(--md-on-surface)" }}>Related: {subject.name} notes {cls.name} NEB</h2>
              <p className="mt-2 md-body-small leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>Looking for more <strong>{subject.name} {cls.name} notes</strong>? Explore all {stream.name} chapters of {subject.name} for {cls.name} NEB — free notes, MCQs and model questions.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link href={subjectUrl(cls, stream, subject)} className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px", color: "var(--md-primary)" }}>All {subject.name} chapters →</Link>
                <Link href={classUrl(cls)} className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px", color: "var(--md-primary)" }}>{cls.name} notes →</Link>
              </div>
            </section>
          </div>
          <aside className="hidden w-[320px] shrink-0 lg:block">
            <SidebarAd />
            <div className="mt-8 md-card md-card-elevated p-4">
              <p className="md-label-small uppercase tracking-widest" style={{ color: "var(--md-on-surface-variant)" }}>Why ads?</p>
              <p className="mt-2 md-body-small leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>Ads keep NEB Notes free for every +2 student in Nepal. Thanks for supporting us.</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
