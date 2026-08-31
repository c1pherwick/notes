import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, ChevronRight, FileText, ClipboardList, Star, Layers } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdUnit } from "@/components/ads/ad-unit";

export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: PageProps<"/classes/[classId]/[streamId]/[subjectId]">,
): Promise<Metadata> {
  const { classId, subjectId } = await props.params;
  const content = await getContent();
  const cls = content.classes.find((c) => c.id === classId);
  const subject = content.subjects.find((s) => s.id === subjectId);
  return { title: subject ? `${subject.name} – ${cls?.name ?? ""}` : "Subject" };
}

export default async function SubjectPage(
  props: PageProps<"/classes/[classId]/[streamId]/[subjectId]">,
) {
  const { classId, streamId, subjectId } = await props.params;
  const content = await getContent();
  const cls = content.classes.find((c) => c.id === classId);
  const stream = content.streams.find((s) => s.id === streamId);
  const subject = content.subjects.find(
    (s) => s.id === subjectId && (s.streamId ?? streamId) === streamId,
  );
  if (!cls || !subject) notFound();

  const chapters = content.chapters
    .filter((c) => c.subjectId === subjectId)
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

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb - NEB style */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        <Link href={`/classes/${classId}`} className="transition-colors hover:text-primary">{cls.name}</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        {stream && (
          <>
            <Link href={`/classes/${classId}/${streamId}`} className="transition-colors hover:text-primary">{stream.name}</Link>
            <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
          </>
        )}
        <span className="text-foreground font-medium">{subject.name}</span>
      </nav>

      <header className="animate-in-fade mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{subject.name}</h1>
        {subject.description && (
          <p className="mt-1 text-sm text-muted-foreground">{subject.description}</p>
        )}
      </header>

      <AdUnit slot="subject-top" className="max-w-3xl" />

      {chapters.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <BookOpen className="h-8 w-8 text-muted-foreground/50" />
          <p className="mt-3 text-sm text-muted-foreground">No chapters yet for this subject.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {chapters.map(({ chapter, categories, notes, mcq, modelPast, important }) => (
            <Link key={chapter.id} href={`/classes/${classId}/${streamId}/${subjectId}/${chapter.id}`} className="group block">
              <Card className="bg-[#f2f2f2] transition-all hover:bg-[#e0e0e0] hover:shadow-md dark:bg-card dark:hover:bg-accent/20 border-transparent">
                <CardContent className="flex items-start gap-4 p-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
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
