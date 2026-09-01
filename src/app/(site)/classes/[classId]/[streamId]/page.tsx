import Link from "next/link";
import { notFound } from "next/navigation";
import { Layers, ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContentAd } from "@/components/ads/ad-unit";
import { SITE, titleForStream, findClassBySlugOrId, findStreamBySlugOrId, classUrl, streamUrl, subjectUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: PageProps<"/classes/[classId]/[streamId]">): Promise<Metadata> {
  const { classId, streamId } = await props.params;
  const content = await getContent();
  const cls = findClassBySlugOrId(content.classes, classId);
  if (!cls) return { title: "Stream Notes NEB" };
  const stream = findStreamBySlugOrId(content.streams.filter((s) => s.classId === cls.id), streamId);
  if (!stream) return { title: "Stream Notes NEB" };
  return {
    title: titleForStream(stream.name, cls.name),
    description: `${stream.name} notes ${cls.name} NEB Nepal - all ${stream.name} subjects, chapters free notes & past papers 2082.`,
    alternates: { canonical: `${SITE}${streamUrl(cls, stream)}` },
    openGraph: { title: titleForStream(stream.name, cls.name), url: `${SITE}${streamUrl(cls, stream)}` },
  };
}

export default async function StreamPage(props: PageProps<"/classes/[classId]/[streamId]">) {
  const { classId, streamId } = await props.params;
  const content = await getContent();
  const cls = findClassBySlugOrId(content.classes, classId);
  if (!cls) notFound();
  const stream = findStreamBySlugOrId(content.streams.filter((s) => s.classId === cls.id), streamId);
  if (!stream) notFound();

  const streamSubjects = content.subjects
    .filter((s) => s.streamId === stream.id)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt)
    .map((subject) => {
      const chapters = content.chapters.filter((c) => c.subjectId === subject.id);
      const chapterIds = chapters.map((c) => c.id);
      const notes = content.notes.filter((n) => chapterIds.includes(n.chapterId) && n.published !== false).length;
      const questions = content.questions.filter((q) => chapterIds.includes(q.chapterId)).length;
      const categories = content.categories.filter((c) => chapterIds.includes(c.chapterId)).length;
      return { subject, chapters: chapters.length, notes, questions, categories };
    });

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        <Link href={classUrl(cls)} className="transition-colors hover:text-primary">{cls.name}</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        <span className="text-foreground font-medium">{stream.name}</span>
      </nav>

      {/* Header */}
      <header className="animate-in-fade mb-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Layers className="h-7 w-7" />
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">{stream.name} Notes {cls.name} - NEB</h1>
            <p className="mt-1 text-sm text-muted-foreground">{stream.description || `All ${stream.name} subjects ${cls.name} NEB notes Nepal - NEB 2082 curriculum.`}</p>
          </div>
        </div>
      </header>

      <ContentAd />

      {streamSubjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <BookOpen className="h-8 w-8 text-muted-foreground/50" />
          <p className="mt-3 text-sm text-muted-foreground">
            No subjects in this stream yet. Check back soon.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {streamSubjects.map(({ subject, chapters, notes, questions, categories }) => (
            <Link key={subject.id} href={subjectUrl(cls, stream, subject)} className="group">
              <Card className="h-full border-transparent">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--md-shape-medium)]" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
                        <BookOpen className="h-5 w-5" />
                      </span>
                      <h2 className="md-title-large" style={{ color: "var(--md-on-surface)" }}>{subject.name}</h2>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  {subject.description && (
                    <p className="mt-1 text-sm text-muted-foreground">{subject.description}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <Badge variant="secondary">{chapters} chapters</Badge>
                    <Badge variant="secondary">{notes} notes</Badge>
                    <Badge variant="secondary">{questions} questions</Badge>
                    {categories > 0 && <Badge variant="secondary">{categories} cats</Badge>}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
