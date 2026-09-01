import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, ChevronRight, FileText, ClipboardList, Star, Layers } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContentAd } from "@/components/ads/ad-unit";
import { PageViewTracker } from "@/components/page-view-tracker";
import { SITE, titleForSubject, findClassBySlugOrId, findStreamBySlugOrId, findSubjectBySlugOrId, classUrl, streamUrl, subjectUrl, chapterUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: PageProps<"/classes/[classId]/[streamId]/[subjectId]">,
): Promise<Metadata> {
  const { classId, streamId, subjectId } = await props.params;
  const content = await getContent();
  const cls = findClassBySlugOrId(content.classes, classId);
  const stream = findStreamBySlugOrId(content.streams.filter((s) => s.classId === cls?.id), streamId);
  const subject = findSubjectBySlugOrId(content.subjects.filter((s) => s.classId === cls?.id && s.streamId === stream?.id), subjectId);
  if (!cls || !subject) return { title: "Subject Notes NEB" };
  return {
    title: titleForSubject(subject.name, cls.name, stream?.name),
    description: `${subject.name} notes ${cls.name} ${stream?.name ?? ""} NEB Nepal - all chapters ${subject.name} NEB notes, past papers free.`,
    alternates: { canonical: `${SITE}${subjectUrl(cls, stream ?? { id: streamId, name: "" }, subject)}` },
    openGraph: { title: titleForSubject(subject.name, cls.name, stream?.name), url: `${SITE}${subjectUrl(cls, stream ?? { id: streamId, name: "" }, subject)}` },
  };
}

export default async function SubjectPage(
  props: PageProps<"/classes/[classId]/[streamId]/[subjectId]">,
) {
  const { classId, streamId, subjectId } = await props.params;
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

  const chapters = content.chapters
    .filter((c) => c.subjectId === subject.id)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt)
    .map((chapter) => {
      const chapterQuestions = content.questions.filter((q) => q.chapterId === chapter.id);
      const cats = content.categories.filter((c) => c.chapterId === chapter.id);
      return {
        chapter,
        categories: cats,
        notes: content.notes.filter((n) => n.chapterId === chapter.id && n.published !== false).length,
        mcq: chapterQuestions.filter((q) => q.kind === "mcq").length,
        modelPast: chapterQuestions.filter((q) => q.kind === "model" || q.kind === "past").length,
        important: chapterQuestions.filter((q) => q.kind === "important").length,
      };
    });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: cls.name, item: `${SITE}${classUrl(cls)}` },
      { "@type": "ListItem", position: 3, name: stream.name, item: `${SITE}${streamUrl(cls, stream)}` },
      { "@type": "ListItem", position: 4, name: subject.name, item: `${SITE}${subjectUrl(cls, stream, subject)}` },
    ],
  };

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${subject.name} ${cls.name} NEB Notes`,
    description: subject.description || `${subject.name} notes for ${cls.name} NEB Nepal - chapters, notes, MCQs, model questions.`,
    provider: { "@type": "Organization", name: "NEB Notes", url: SITE },
    educationalLevel: cls.name,
    inLanguage: "en",
    isAccessibleForFree: true,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `${chapters.length} chapters`,
    },
    numberOfCredits: chapters.length,
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${subject.name} Chapters`,
    description: `Chapters of ${subject.name} for ${cls.name} NEB`,
    numberOfItems: chapters.length,
    itemListElement: chapters.map((ch, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: ch.chapter.name,
      url: `${SITE}${chapterUrl(cls, stream, subject, ch.chapter)}`,
    })),
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <PageViewTracker path={`/classes/${cls.name}/${stream.name}/${subject.name}`} />

      {/* Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        <Link href={classUrl(cls)} className="transition-colors hover:text-primary">{cls.name}</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        <Link href={streamUrl(cls, stream)} className="transition-colors hover:text-primary">{stream.name}</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        <span className="text-foreground font-medium">{subject.name}</span>
      </nav>

      <header className="animate-in-fade mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{subject.name} Notes {cls.name} {stream.name} - NEB</h1>
        <p className="mt-1 text-sm text-muted-foreground">{subject.description || `Free ${subject.name} notes ${cls.name} ${stream.name} NEB Nepal - chapter wise notes, MCQs, past papers.`}</p>
      </header>

      <ContentAd />

      {chapters.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <BookOpen className="h-8 w-8 text-muted-foreground/50" />
          <p className="mt-3 text-sm text-muted-foreground">No chapters yet for this subject.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {chapters.map(({ chapter, categories, notes, mcq, modelPast, important }) => (
            <Link key={chapter.id} href={chapterUrl(cls, stream, subject, chapter)} className="group block">
              <Card className="border-transparent">
                <CardContent className="flex items-start gap-4 p-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--md-shape-medium)]" style={{ background: "var(--md-primary)", color: "var(--md-on-primary)" }}>
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-base font-bold text-foreground group-hover:text-primary">{chapter.name}</h2>
                      {categories.length > 0 && (
                        <Badge variant="secondary" className="inline-flex items-center gap-1">
                          <Layers className="h-3 w-3" /> {categories.length} categories
                        </Badge>
                      )}
                    </div>
                    {chapter.description && (
                      <p className="mt-0.5 text-sm text-muted-foreground">{chapter.description}</p>
                    )}
                    <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1"><FileText className="h-3.5 w-3.5" /> {notes} notes</span>
                      <span className="inline-flex items-center gap-1"><ClipboardList className="h-3.5 w-3.5" /> {mcq} MCQs</span>
                      <span className="inline-flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {modelPast} model/past</span>
                      <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" /> {important} important</span>
                    </div>
                  </div>
                  {categories.length > 0 && (
                    <div className="hidden max-w-[180px] flex-wrap justify-end gap-1 sm:flex">
                      {categories.slice(0, 3).map((cat) => (
                        <Badge key={cat.id} variant="outline">{cat.name}</Badge>
                      ))}
                      {categories.length > 3 && <Badge variant="outline">+{categories.length - 3}</Badge>}
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
