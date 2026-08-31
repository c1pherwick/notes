import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { ChapterView } from "@/components/chapter-view";

export const dynamic = "force-dynamic";

export async function generateMetadata(
  props: PageProps<"/classes/[classId]/[streamId]/[subjectId]/[chapterId]">,
): Promise<Metadata> {
  const { subjectId, chapterId } = await props.params;
  const content = await getContent();
  const subject = content.subjects.find((s) => s.id === subjectId);
  const chapter = content.chapters.find((c) => c.id === chapterId);
  return {
    title: chapter ? `${chapter.name} – ${subject?.name ?? ""}` : "Chapter",
  };
}

export default async function ChapterPage(
  props: PageProps<"/classes/[classId]/[streamId]/[subjectId]/[chapterId]">,
) {
  const { classId, streamId, subjectId, chapterId } = await props.params;
  const content = await getContent();
  const cls = content.classes.find((c) => c.id === classId);
  const stream = content.streams.find((s) => s.id === streamId);
  const subject = content.subjects.find(
    (s) => s.id === subjectId && (s.streamId ?? streamId) === streamId,
  );
  const chapter = content.chapters.find((c) => c.id === chapterId);
  if (!cls || !subject || !chapter) notFound();

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb - NEB style */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link
            href={`/classes/${classId}/${streamId}/${subjectId}`}
            className="flex items-center gap-1 rounded-md px-2 py-1 transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Link>
          <span className="text-muted-foreground/50">/</span>
          <Link href="/" className="transition-colors hover:text-primary">Home</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/50" />
          <Link href={`/classes/${classId}`} className="transition-colors hover:text-primary">{cls.name}</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/50" />
          {stream && (
            <>
              <Link href={`/classes/${classId}/${streamId}`} className="transition-colors hover:text-primary">{stream.name}</Link>
              <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/50" />
            </>
          )}
          <Link href={`/classes/${classId}/${streamId}/${subjectId}`} className="transition-colors hover:text-primary">{subject.name}</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/50" />
          <span className="font-semibold text-foreground">{chapter.name}</span>
        </nav>

        <ChapterView content={content} subject={subject} chapter={chapter} classId={classId} streamId={streamId} />
      </div>
    </div>
  );
}
