import Link from "next/link";
import { notFound } from "next/navigation";
import { Layers, ArrowRight, GraduationCap, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdUnit } from "@/components/ads/ad-unit";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: PageProps<"/classes/[classId]">): Promise<Metadata> {
  const { classId } = await props.params;
  const content = await getContent();
  const cls = content.classes.find((c) => c.id === classId);
  return { title: cls ? `${cls.name} – streams` : "Class" };
}

export default async function ClassPage(props: PageProps<"/classes/[classId]">) {
  const { classId } = await props.params;
  const content = await getContent();
  const cls = content.classes.find((c) => c.id === classId);
  if (!cls) notFound();

  const classStreams = content.streams
    .filter((s) => s.classId === classId)
    .map((stream) => {
      const subjects = content.subjects.filter((s) => s.streamId === stream.id);
      const subjectIds = subjects.map((s) => s.id);
      const chapterIds = content.chapters
        .filter((c) => subjectIds.includes(c.subjectId))
        .map((c) => c.id);
      const notes = content.notes.filter((n) => chapterIds.includes(n.chapterId) && n.published !== false).length;
      const questions = content.questions.filter((q) => chapterIds.includes(q.chapterId)).length;
      return { stream, subjects: subjects.length, notes, questions };
    });

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Breadcrumb - NEB style */}
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <ChevronRight className="h-3 w-3 text-muted-foreground/60" />
        <span className="text-foreground font-medium">{cls.name}</span>
      </nav>

      {/* Header */}
      <header className="animate-in-fade mb-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <GraduationCap className="h-7 w-7" />
          </span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">{cls.name}</h1>
            {cls.description && (
              <p className="mt-1 text-sm text-muted-foreground">{cls.description}</p>
            )}
          </div>
        </div>
      </header>

      <AdUnit slot="class-top" className="max-w-3xl" />

      {classStreams.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
          <Layers className="h-8 w-8 text-muted-foreground/50" />
          <p className="mt-3 text-sm text-muted-foreground">
            No streams yet. Check back soon.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classStreams.map(({ stream, subjects, notes, questions }) => (
            <Link key={stream.id} href={`/classes/${classId}/${stream.id}`} className="group">
              <Card className="h-full bg-[#f2f2f2] transition-all hover:bg-[#e0e0e0] hover:shadow-md dark:bg-card dark:hover:bg-accent/20 border-transparent">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <h2 className="text-base font-bold text-primary group-hover:underline">{stream.name}</h2>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                  </div>
                  {stream.description && (
                    <p className="mt-1 text-sm text-muted-foreground">{stream.description}</p>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <Badge variant="secondary">{subjects} subjects</Badge>
                    <Badge variant="secondary">{notes} notes</Badge>
                    <Badge variant="secondary">{questions} questions</Badge>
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
