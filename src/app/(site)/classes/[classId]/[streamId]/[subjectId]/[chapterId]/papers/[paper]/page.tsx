import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FileText, Newspaper } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { isModel } from "@/lib/types";
import type { Question } from "@/lib/types";
import { driveOpenUrl, slugify } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { PrintButton } from "@/components/print-button";
import { ContentAd } from "@/components/ads/ad-unit";

export const dynamic = "force-dynamic";

type PaperParams = {
  classId: string;
  streamId: string;
  subjectId: string;
  chapterId: string;
  paper: string;
};

type PaperPageProps = { params: Promise<PaperParams> };

export async function generateMetadata({ params }: PaperPageProps): Promise<Metadata> {
  const p = await params;
  const paper = await resolvePaper(p);
  if (!paper) return { title: "Question Paper NEB Notes | NEB Notes" };
  const content = await getContent();
  const cls = content.classes.find((c) => c.id === paper.classId);
  return {
    title: `${paper.name} - ${paper.chapter.name} ${paper.subject.name} ${cls?.name ?? ""} NEB Past Paper | NEB Notes`,
    description: `${paper.name} for ${paper.chapter.name} ${paper.subject.name} ${cls?.name ?? ""} NEB - model & past paper questions with answers, nebnotes.tech.`,
    alternates: { canonical: `https://nebnotes.tech/classes/${paper.classId}/${paper.streamId}/${paper.subject.id}/${paper.chapter.id}/papers/${p.paper}` },
    openGraph: { title: `${paper.name} - ${paper.subject.name} NEB`, url: `https://nebnotes.tech/classes/${paper.classId}/${paper.streamId}/${paper.subject.id}/${paper.chapter.id}/papers/${p.paper}` },
  };
}

async function resolvePaper(
  params: {
    classId: string;
    streamId: string;
    subjectId: string;
    chapterId: string;
    paper: string;
  },
) {
  const content = await getContent();
  const subject = content.subjects.find((s) => s.id === params.subjectId);
  const chapter = content.chapters.find((c) => c.id === params.chapterId);
  if (!subject || !chapter) return null;

  const list = content.questions.filter(
    (q) => q.chapterId === chapter.id && (q.kind === "model" || q.kind === "past"),
  );
  const byPaper = new Map<string, Question[]>();
  for (const q of list) {
    const key = q.paper || (isModel(q) ? "Model Questions" : "Past Papers");
    const arr = byPaper.get(key) ?? [];
    arr.push(q);
    byPaper.set(key, arr);
  }
  for (const [name, items] of byPaper) {
    if (slugify(name) === params.paper) {
      return {
        name,
        items: items.sort((a, b) => (b.year ?? "").localeCompare(a.year ?? "")),
        subject,
        chapter,
        classId: params.classId,
        streamId: params.streamId,
      };
    }
  }
  return null;
}

export default async function PaperPage({ params }: PaperPageProps) {
  const p = await params;
  const paper = await resolvePaper(p);
  if (!paper) notFound();

  const { name, items, subject, chapter, classId, streamId } = paper;
  const questions = items.filter((q) => q.prompt.trim());
  const paperFile = items.find((q) => q.driveUrl)?.driveUrl;
  const openUrl = paperFile ? driveOpenUrl(paperFile) : null;
  const totalMarks = questions.reduce((a, q) => a + (q.marks ?? 0), 0);
  const first = items[0];

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb - NEB style */}
        <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Link
            href={`/classes/${classId}/${streamId}/${subject.id}/${chapter.id}`}
            className="flex items-center gap-1 rounded-md px-2 py-1 transition-colors hover:bg-primary/10 hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {chapter.name}
          </Link>
          <span className="text-muted-foreground/50">/</span>
          <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        </nav>

        <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
          {/* Header */}
          <header className="border-b p-6 sm:p-8" style={{ background: "var(--md-surface-container-lowest)" }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Newspaper className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary">
                    {subject.name} · {chapter.name}
                  </p>
                  <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {name}
                  </h1>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {isModel(first) && <Badge variant="warning">Model</Badge>}
                {first?.year && <Badge variant="secondary">{first.year}</Badge>}
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed border-border pt-4 text-sm text-muted-foreground">
              <span><span className="font-bold text-foreground">{questions.length}</span> questions</span>
              {totalMarks > 0 && <span><span className="font-bold text-foreground">{totalMarks}</span> marks</span>}
              {first?.year && <span>Year {first.year}</span>}
              {openUrl && (
                <a
                  href={openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-primary transition-colors hover:text-primary/80"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Open paper in Drive
                </a>
              )}
            </div>
          </header>

          <ContentAd />

          {/* Questions */}
          <div className="p-6 sm:p-8">
            {questions.length === 0 ? (
              <div className="flex flex-col items-center gap-3 py-10 text-center">
                <FileText className="h-8 w-8 text-muted-foreground/50" />
                <p className="max-w-sm text-sm text-muted-foreground">
                  No typed questions yet.{" "}
                  {openUrl ? (
                    <>
                      Open the paper below to view the full question paper.
                    </>
                  ) : (
                    "Check back soon."
                  )}
                </p>
                {openUrl && (
                  <a
                    href={openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-lg"
                  >
                    <ExternalLink className="h-4 w-4" /> Open in Google Drive
                  </a>
                )}
              </div>
            ) : (
              <ol className="space-y-6">
                {questions.map((q, i) => (
                  <li key={q.id} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="whitespace-pre-line text-[15px] leading-7 text-foreground">
                        {q.prompt}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {isModel(q) && <Badge variant="warning">Model</Badge>}
                        {q.tags.map((t) => (
                          <Badge key={t} variant="outline">{t}</Badge>
                        ))}
                        {q.marks ? <Badge variant="secondary">{q.marks} marks</Badge> : null}
                        {q.year ? <Badge variant="secondary">{q.year}</Badge> : null}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {/* Footer */}
          <footer className="flex items-center justify-between gap-3 border-t p-5" style={{ background: "var(--md-surface-container-lowest)" }}>
            <p className="text-xs text-muted-foreground">
              {subject.name} · {chapter.name}
            </p>
            <PrintButton className="rounded-full border-border font-semibold hover:bg-primary hover:text-primary-foreground hover:border-primary" />
          </footer>
        </article>
      </div>
    </div>
  );
}
