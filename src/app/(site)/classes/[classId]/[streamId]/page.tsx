import Link from "next/link";
import { getContent } from "@/lib/store";
import { BookOpen, ChevronRight } from "lucide-react";

export default async function StreamPage({ params }: { params: { classId: string; streamId: string } }) {
  let content;
  try { content = await getContent(); } catch { return <main style={{ padding: 32 }}>Database not configured.</main>; }
  const cls = content.classes.find((c) => c.id === params.classId);
  const stream = content.streams.find((s) => s.id === params.streamId && s.classId === params.classId);
  if (!cls || !stream) return <main style={{ padding: 32 }}>Not found.</main>;

  const subjects = content.subjects.filter((s) => s.classId === cls.id && s.streamId === stream.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  return (
    <div>
      <section style={{ background: "linear-gradient(135deg, var(--md-secondary-container), var(--md-primary-container))", padding: "48px 16px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }} className="md-body-small">
            <Link href="/classes" style={{ color: "var(--md-primary)", textDecoration: "none" }}>Classes</Link>
            <ChevronRight style={{ width: 12, height: 12, color: "var(--md-on-secondary-container)", opacity: 0.5 }} />
            <Link href={`/classes/${cls.id}`} style={{ color: "var(--md-primary)", textDecoration: "none" }}>{cls.name}</Link>
            <ChevronRight style={{ width: 12, height: 12, color: "var(--md-on-secondary-container)", opacity: 0.5 }} />
            <span style={{ color: "var(--md-on-secondary-container)", opacity: 0.7 }}>{stream.name}</span>
          </div>
          <h1 className="md-headline-large" style={{ fontWeight: 700, color: "var(--md-on-secondary-container)", margin: 0 }}>{stream.name}</h1>
        </div>
      </section>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px", display: "grid", gap: 8 }}>
        {subjects.map((s) => {
          const chCount = content.chapters.filter((ch) => ch.subjectId === s.id).length;
          return (
            <Link key={s.id} href={`/classes/${cls.id}/${stream.id}/${s.id}`} style={{ textDecoration: "none" }}>
              <div className="md-card md-card-elevated" style={{ padding: 16, display: "flex", alignItems: "center", gap: 12 }}>
                <div className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}><BookOpen className="h-4 w-4" /></div>
                <div style={{ flex: 1 }}>
                  <div className="md-title-small" style={{ fontWeight: 600, color: "var(--md-on-surface)" }}>{s.name}</div>
                  <span className="md-badge md-badge-tonal" style={{ marginTop: 4 }}>{chCount} chapters</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
