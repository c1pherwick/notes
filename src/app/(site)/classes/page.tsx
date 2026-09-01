import Link from "next/link";
import { GraduationCap, BookOpen, FileText, ArrowRight, Layers, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { AdUnit, AutoRelaxedAd } from "@/components/ads/ad-unit";
import { Badge } from "@/components/ui/badge";
import { subjectUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Browse Classes | NEB Notes",
  description: "Browse all classes available on NEB Notes — Class 11, Class 12 and more. Free notes, MCQs, model questions for NEB students in Nepal.",
  alternates: { canonical: "https://nebnotes.tech/classes" },
};

export default async function ClassesPage() {
  const content = await getContent();

  const byClass = content.classes
    .slice()
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt)
    .map((cls) => {
      const subjects = content.subjects.filter((s) => s.classId === cls.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt);
      const streams = content.streams.filter((s) => s.classId === cls.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt);
      const chapterIds = content.chapters.filter((c) => subjects.some((s) => s.id === c.subjectId)).map((c) => c.id);
      const noteCount = content.notes.filter((n) => chapterIds.includes(n.chapterId) && n.published !== false).length;
      const qCount = content.questions.filter((q) => chapterIds.includes(q.chapterId)).length;

      // Group subjects by stream
      const byStream = streams.map((stream) => {
        const streamSubjects = subjects.filter((s) => s.streamId === stream.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt);
        return { stream, subjects: streamSubjects };
      }).filter((g) => g.subjects.length > 0);

      // Subjects without a stream
      const orphanSubjects = subjects.filter((s) => !streams.some((st) => st.id === s.streamId)).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt);

      return { cls, subjects, streams, byStream, orphanSubjects, noteCount, qCount };
    });

  return (
    <div className="min-h-screen" style={{ background: "var(--md-surface)" }}>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(160deg, var(--md-primary-container) 0%, var(--md-surface) 100%)", borderBottom: "1px solid var(--md-outline-variant)" }}>
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm" style={{ color: "var(--md-on-surface-variant)" }}>
            <Link href="/" className="hover:underline" style={{ color: "var(--md-primary)" }}>Home</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="font-medium" style={{ color: "var(--md-on-surface)" }}>Classes</span>
          </nav>
          <div className="flex items-center gap-3 mb-3">
            <span className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-on-primary-container)" }}>
              <Layers className="h-5 w-5" />
            </span>
            <h1 className="md-display-small sm:md-display-medium tracking-tight" style={{ color: "var(--md-on-surface)" }}>
              Browse All <span style={{ color: "var(--md-primary)" }}>Classes</span>
            </h1>
          </div>
          <p className="mt-3 max-w-2xl md-body-large" style={{ color: "var(--md-on-surface-variant)" }}>
            Select a class to explore subjects, chapters, notes, MCQs and model questions.
            Free study materials for NEB students in Nepal.
          </p>
        </div>
      </section>

      <AdUnit className="max-w-5xl mx-auto my-6" />

      {/* Class cards */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {byClass.length === 0 ? (
          <div className="md-card md-card-outlined flex flex-col items-center justify-center py-20 text-center">
            <GraduationCap className="h-12 w-12" style={{ color: "var(--md-outline)" }} />
            <p className="mt-4 md-title-large" style={{ color: "var(--md-on-surface)" }}>No classes yet</p>
            <p className="mt-1 md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>Check back soon for study materials.</p>
          </div>
        ) : (
          <div className="space-y-12">
            {byClass.map(({ cls, subjects, byStream, orphanSubjects, noteCount, qCount }) => (
              <div key={cls.id}>
                {/* Class header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-on-primary-container)" }}>
                    <GraduationCap className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h2 className="md-headline-small tracking-tight" style={{ color: "var(--md-on-surface)" }}>{cls.name}</h2>
                    {cls.description && <p className="md-body-medium mt-0.5" style={{ color: "var(--md-on-surface-variant)" }}>{cls.description}</p>}
                  </div>
                  <div className="hidden sm:flex gap-2">
                    <Badge variant="secondary" className="items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {subjects.length} subjects</Badge>
                    <Badge variant="secondary" className="items-center gap-1"><FileText className="h-3.5 w-3.5" /> {noteCount} notes</Badge>
                    <Badge variant="secondary" className="items-center gap-1"><Layers className="h-3.5 w-3.5" /> {qCount} questions</Badge>
                  </div>
                </div>

                {/* Streams */}
                {byStream.map(({ stream, subjects: streamSubjects }) => (
                  <div key={stream.id} className="mb-6">
                    <div className="flex items-center gap-2 mb-3 ml-16">
                      <Layers className="h-4 w-4" style={{ color: "var(--md-primary)" }} />
                      <h3 className="md-label-large uppercase tracking-wider" style={{ color: "var(--md-on-surface-variant)" }}>{stream.name}</h3>
                      <span className="md-body-small" style={{ color: "var(--md-outline)" }}>· {streamSubjects.length} subjects</span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 ml-16">
                      {streamSubjects.map((subject) => {
                        const subChapters = content.chapters.filter((c) => c.subjectId === subject.id);
                        const subNoteCount = content.notes.filter((n) => subChapters.some((c) => c.id === n.chapterId) && n.published !== false).length;
                        return (
                          <Link key={subject.id} href={subjectUrl(cls, stream, subject)} className="group block">
                            <div className="md-card md-card-elevated p-4 md-state-layer transition-all group-hover:shadow-[var(--md-elevation-2)]">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
                                    <BookOpen className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <h4 className="md-title-medium truncate" style={{ color: "var(--md-on-surface)" }}>{subject.name}</h4>
                                    {subject.description && (
                                      <p className="mt-0.5 md-body-small line-clamp-1" style={{ color: "var(--md-on-surface-variant)" }}>{subject.description}</p>
                                    )}
                                  </div>
                                </div>
                                <ArrowRight className="h-4 w-4 transition-all group-hover:translate-x-1 shrink-0 mt-1" style={{ color: "var(--md-primary)" }} />
                              </div>
                              <div className="mt-3 flex items-center gap-4 md-body-small" style={{ color: "var(--md-outline)" }}>
                                <span className="inline-flex items-center gap-1"><FileText className="h-3 w-3" /> {subNoteCount} notes</span>
                                <span>{subChapters.length} chapters</span>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Orphan subjects (no stream) */}
                {orphanSubjects.length > 0 && (
                  <div className="ml-16">
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {orphanSubjects.map((subject) => {
                        const subChapters = content.chapters.filter((c) => c.subjectId === subject.id);
                        const subNoteCount = content.notes.filter((n) => subChapters.some((c) => c.id === n.chapterId) && n.published !== false).length;
                        const fallbackStream = content.streams.find((s) => s.classId === cls.id);
                        return (
                          <Link key={subject.id} href={subjectUrl(cls, fallbackStream || { id: "", name: "" }, subject)} className="group block">
                            <div className="md-card md-card-elevated p-4 md-state-layer transition-all group-hover:shadow-[var(--md-elevation-2)]">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
                                    <BookOpen className="h-4 w-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <h4 className="md-title-medium truncate" style={{ color: "var(--md-on-surface)" }}>{subject.name}</h4>
                                    {subject.description && (
                                      <p className="mt-0.5 md-body-small line-clamp-1" style={{ color: "var(--md-on-surface-variant)" }}>{subject.description}</p>
                                    )}
                                  </div>
                                </div>
                                <ArrowRight className="h-4 w-4 transition-all group-hover:translate-x-1 shrink-0 mt-1" style={{ color: "var(--md-primary)" }} />
                              </div>
                              <div className="mt-3 flex items-center gap-4 md-body-small" style={{ color: "var(--md-outline)" }}>
                                <span className="inline-flex items-center gap-1"><FileText className="h-3 w-3" /> {subNoteCount} notes</span>
                                <span>{subChapters.length} chapters</span>
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <AdUnit className="max-w-5xl mx-auto my-6" />
      <AutoRelaxedAd className="max-w-3xl mx-auto" />
    </div>
  );
}
