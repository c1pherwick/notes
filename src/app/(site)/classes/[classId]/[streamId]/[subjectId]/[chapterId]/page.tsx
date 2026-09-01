import Link from "next/link";
import { getContent } from "@/lib/store";
import { ChevronRight } from "lucide-react";
import { ChapterView } from "@/app/(site)/_components/chapter-view";

export default async function ChapterPage({ params }: { params: { classId: string; streamId: string; subjectId: string; chapterId: string } }) {
  let content;
  try { content = await getContent(); } catch { return <main style={{ padding: 32 }}>Database not configured.</main>; }
  const cls = content.classes.find((c) => c.id === params.classId);
  const subject = content.subjects.find((s) => s.id === params.subjectId && s.classId === params.classId);
  const chapter = content.chapters.find((ch) => ch.id === params.chapterId && ch.subjectId === params.subjectId);
  if (!cls || !subject || !chapter) return <main style={{ padding: 32 }}>Not found.</main>;

  const streamId = subject.streamId ?? params.streamId;
  const stream = content.streams.find((s) => s.id === streamId);

  return (
    <main style={{ padding: "0 16px 32px", maxWidth: 980, margin: "0 auto" }}>
      <div style={{ padding: "16px 0", borderBottom: "1px solid var(--md-outline-variant)", marginBottom: 24 }}>
        <div className="md-body-small" style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", color: "var(--md-on-surface-variant)" }}>
          <Link href="/classes" style={{ color: "var(--md-primary)", textDecoration: "none" }}>Classes</Link>
          <ChevronRight style={{ width: 12, height: 12 }} />
          <Link href={`/classes/${cls.id}`} style={{ color: "var(--md-primary)", textDecoration: "none" }}>{cls.name}</Link>
          <ChevronRight style={{ width: 12, height: 12 }} />
          {stream && <><Link href={`/classes/${cls.id}/${stream.id}`} style={{ color: "var(--md-primary)", textDecoration: "none" }}>{stream.name}</Link><ChevronRight style={{ width: 12, height: 12 }} /></>}
          <Link href={`/classes/${cls.id}/${streamId}/${subject.id}`} style={{ color: "var(--md-primary)", textDecoration: "none" }}>{subject.name}</Link>
          <ChevronRight style={{ width: 12, height: 12 }} />
          <span style={{ color: "var(--md-on-surface)" }}>{chapter.name}</span>
        </div>
      </div>
      <ChapterView content={content} subject={subject} chapter={chapter} classId={cls.id} streamId={streamId} />
    </main>
  );
}
