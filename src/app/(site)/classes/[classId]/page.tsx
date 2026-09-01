import Link from "next/link";
import { getContent } from "@/lib/store";
import { BookOpen, Layers, ChevronRight } from "lucide-react";

export default async function ClassPage({ params }: { params: { classId: string } }) {
  let content;
  try { content = await getContent(); } catch { return <main style={{ padding: 32 }}>Database not configured.</main>; }
  const cls = content.classes.find((c) => c.id === params.classId);
  if (!cls) return <main style={{ padding: 32 }}>Not found.</main>;

  const streams = content.streams.filter((s) => s.classId === cls.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
  const subjects = content.subjects.filter((s) => s.classId === cls.id && !s.streamId).sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  return (
    <div>
      <section style={{ background: "linear-gradient(135deg, var(--md-primary-container), var(--md-secondary-container))", padding: "48px 16px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }} className="md-body-small">
            <Link href="/classes" style={{ color: "var(--md-primary)", textDecoration: "none" }}>Classes</Link>
            <ChevronRight style={{ width: 12, height: 12, color: "var(--md-on-primary-container)", opacity: 0.5 }} />
            <span style={{ color: "var(--md-on-primary-container)", opacity: 0.7 }}>{cls.name}</span>
          </div>
          <h1 className="md-headline-large" style={{ fontWeight: 700, color: "var(--md-on-primary-container)", margin: 0 }}>{cls.name}</h1>
        </div>
      </section>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
        {streams.length > 0 && streams.map((st) => {
          const subs = content.subjects.filter((s) => s.classId === cls.id && s.streamId === st.id);
          return (
            <section key={st.id} style={{ marginBottom: 32 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <Layers className="h-4 w-4" style={{ color: "var(--md-secondary)" }} />
                <h2 className="md-title-large" style={{ fontWeight: 700, color: "var(--md-on-surface)", margin: 0 }}>{st.name}</h2>
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                {subs.map((s) => {
                  const chCount = content.chapters.filter((ch) => ch.subjectId === s.id).length;
                  return (
                    <Link key={s.id} href={`/classes/${cls.id}/${st.id}/${s.id}`} style={{ textDecoration: "none" }}>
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
            </section>
          );
        })}

        {subjects.length > 0 && (
          <section>
            <h2 className="md-title-large" style={{ fontWeight: 700, color: "var(--md-on-surface)", marginBottom: 12 }}>Subjects</h2>
            <div style={{ display: "grid", gap: 8 }}>
              {subjects.map((s) => {
                const chCount = content.chapters.filter((ch) => ch.subjectId === s.id).length;
                const stId = s.streamId ?? streams[0]?.id ?? "general";
                return (
                  <Link key={s.id} href={`/classes/${cls.id}/${stId}/${s.id}`} style={{ textDecoration: "none" }}>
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
          </section>
        )}
      </div>
    </div>
  );
}
