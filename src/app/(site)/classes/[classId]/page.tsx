import Link from "next/link";
import { notFound } from "next/navigation";
import { GraduationCap, ArrowRight, Layers, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { Badge } from "@/components/ui/badge";
import { AdUnit } from "@/components/ads/ad-unit";
import { SITE, titleForClass, findClassBySlugOrId, classUrl, streamUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: PageProps<"/classes/[classId]">): Promise<Metadata> {
  const { classId } = await props.params;
  const content = await getContent();
  const cls = findClassBySlugOrId(content.classes, classId);
  if (!cls) return { title: "Class Notes NEB" };
  return {
    title: titleForClass(cls.name),
    description: `${cls.name} notes NEB Nepal - all subjects, chapters with notes, MCQs, model questions & past papers. Free ${cls.name} NEB notes 2082 curriculum. Science, Management, Humanities.`,
    keywords: [`${cls.name} notes`, `NEB ${cls.name} notes`, `${cls.name} MCQs`, `${cls.name} model questions`, `${cls.name} past papers NEB`],
    alternates: { canonical: `${SITE}${classUrl(cls)}` },
    openGraph: {
      title: titleForClass(cls.name),
      description: `${cls.name} NEB notes - Science, Management, Humanities. Free notes, MCQs, model questions.`,
      url: `${SITE}${classUrl(cls)}`,
    },
  };
}

export default async function ClassPage(props: PageProps<"/classes/[classId]">) {
  const { classId } = await props.params;
  const content = await getContent();
  const cls = findClassBySlugOrId(content.classes, classId);
  if (!cls) notFound();

  const classStreams = content.streams
    .filter((s) => s.classId === cls.id)
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt)
    .map((stream) => {
      const subjectIds = content.subjects
        .filter((s) => s.streamId === stream.id)
        .map((s) => s.id);
      const chapterIds = content.chapters
        .filter((c) => subjectIds.includes(c.subjectId))
        .map((c) => c.id);
      const notes = content.notes.filter((n) => chapterIds.includes(n.chapterId) && n.published !== false).length;
      const questions = content.questions.filter((q) => chapterIds.includes(q.chapterId)).length;
      return { stream, subjects: subjectIds.length, notes, questions };
    });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: cls.name, item: `${SITE}${classUrl(cls)}` },
    ],
  };

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${cls.name} NEB Notes`,
    description: cls.description || `Free notes, MCQs, model questions for ${cls.name} NEB Nepal`,
    provider: { "@type": "Organization", name: "NEB Notes", url: SITE },
    educationalLevel: cls.name,
    inLanguage: "en",
    isAccessibleForFree: true,
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }} />

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm" style={{ color: "var(--md-on-surface-variant)" }}>
        <Link href="/" className="transition-colors hover:text-primary">Home</Link>
        <ChevronRight className="h-3 w-3" style={{ color: "var(--md-outline)" }} />
        <Link href="/classes" className="transition-colors hover:text-primary">Classes</Link>
        <ChevronRight className="h-3 w-3" style={{ color: "var(--md-outline)" }} />
        <span className="font-semibold" style={{ color: "var(--md-on-surface)" }}>{cls.name}</span>
      </nav>

      <header className="mb-8">
        <div className="flex items-center gap-4">
          <span className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-on-primary-container)" }}>
            <GraduationCap className="h-6 w-6" />
          </span>
          <div>
            <h1 className="md-headline-medium tracking-tight" style={{ color: "var(--md-on-surface)" }}>{cls.name} Notes NEB - All Subjects</h1>
            <p className="mt-1 md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>
              {cls.description || `Free ${cls.name} notes NEB Nepal - Science, Management, Humanities notes, model questions & past papers.`}
            </p>
          </div>
        </div>
      </header>

      <AdUnit className="max-w-3xl mx-auto my-6" />

      {classStreams.length === 0 ? (
        <div className="md-card md-card-outlined flex flex-col items-center justify-center py-16 text-center">
          <Layers className="h-10 w-10" style={{ color: "var(--md-outline)" }} />
          <p className="mt-3 md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>No streams yet. Check back soon.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classStreams.map(({ stream, subjects, notes, questions }) => (
            <Link key={stream.id} href={streamUrl(cls, stream)} className="group">
              <div className="md-card md-card-elevated h-full p-5 md-state-layer transition-all group-hover:shadow-[var(--md-elevation-2)]">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="md-title-large tracking-tight" style={{ color: "var(--md-on-surface)" }}>{stream.name}</h2>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" style={{ color: "var(--md-primary)" }} />
                </div>
                {stream.description && <p className="mt-1 md-body-small" style={{ color: "var(--md-on-surface-variant)" }}>{stream.description}</p>}
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="secondary" className="items-center gap-1"><Layers className="h-3 w-3" /> {subjects} subjects</Badge>
                  <Badge variant="secondary" className="items-center gap-1"><GraduationCap className="h-3 w-3" /> {notes} notes</Badge>
                  <Badge variant="secondary" className="items-center gap-1"><ArrowRight className="h-3 w-3" /> {questions} questions</Badge>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Internal Links */}
      <section className="mt-8 md-card md-card-filled p-5">
        <h2 className="md-title-medium" style={{ color: "var(--md-on-surface)" }}>Explore {cls.name} Notes</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href="/classes" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>All Classes →</Link>
          <Link href="/about" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>About NEB Notes →</Link>
          <Link href="/contact" className="md-btn md-btn-text" style={{ height: 32, padding: "0 8px" }}>Contact Us →</Link>
        </div>
      </section>
    </div>
  );
}
