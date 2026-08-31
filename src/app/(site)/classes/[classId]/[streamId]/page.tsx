import Link from "next/link";
import { notFound } from "next/navigation";
import { Layers, ArrowRight, BookOpen, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdUnit } from "@/components/ads/ad-unit";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: PageProps<"/classes/[classId]/[streamId]">): Promise<Metadata> {
  const { classId, streamId } = await props.params;
  const content = await getContent();
  const cls = content.classes.find((c) => c.id === classId);
  const stream = content.streams.find((s) => s.id === streamId);
  return { title: stream ? `${stream.name} – ${cls?.name ?? ""}` : "Stream" };
}

export default async function StreamPage(props: PageProps<"/classes/[classId]/[streamId]">) {
  const { classId, streamId } = await props.params;
  const content = await getContent();
  const cls = content.classes.find((c) => c.id === classId);
  const stream = content.streams.find((s) => s.id === streamId && s.classId === classId);
  if (!cls || !stream) notFound();

  const streamSubjects = content.subjects
    .filter((s) => s.streamId === stream.id)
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
      {/* Breadcrumb - NEB style */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        <Link href={`/classes/${classId}`} className="transition-colors hover:text-primary">{cls.name}</Link>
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
            <h1 className="text-3xl font-bold tracking-tight text-foreground">{stream.name}</h1>
            {stream.description && (
              <p className="mt-1 text-sm text-muted-foreground">{stream.description}</p>
            )}
          </div>
        </div>
      </header>

      <AdUnit slot="stream-top" className="max-w-3xl" />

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
            <Link key={subject.id} href={`/classes/${classId}/${streamId}/${subject.id}`} className="group">
              <Card className="h-full bg-[#f2f2f2] transition-all hover:bg-[#e0e0e0] hover:shadow-md dark:bg-card dark:hover:bg-accent/20 border-transparent">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <h2 className="text-base font-bold text-primary group-hover:underline">{subject.name}</h2>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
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
