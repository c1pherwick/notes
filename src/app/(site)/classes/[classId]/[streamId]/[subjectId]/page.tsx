import Link from "next/link";
import { getContent } from "@/lib/store";
import { FileText, ChevronRight } from "lucide-react";

export default async function SubjectPage({ params }: { params: { classId: string; streamId: string; subjectId: string } }) {
  let content;
  try { content = await getContent(); } catch { return <main style={{ padding: 32 }}>Database not configured.</main>; }
  const cls = content.classes.find((c) => c.id === params.classId);
  const subject = content.subjects.find((s) => s.id === params.subjectId && s.classId === params.classId);
  if (!cls || !subject) return <main style={{ padding: 32 }}>Not found.</main>;

  const streamId = subject.streamId ?? params.streamId;
  const stream = content.streams.find((s) => s.id === streamId);
  const chapters = content.chapters.filter((ch) => ch.subjectId === subject.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  return (
    <div>
      <section style={{ background: "linear-gradient(135deg, var(--md-primary-container), var(--md-tertiary-container))", padding: "48px 16px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12, flexWrap: "wrap" }} className="md-body-small">
            <Link href="/classes" style={{ color: "var(--md-primary)", textDecoration: "none" }}>Classes</Link>
            <ChevronRight style={{ width: 12, height: 12, opacity: 0.5 }} />
            <Link href={`/classes/${cls.id}`} style={{ color: "var(--md-primary)", textDecoration: "none" }}>{cls.name}</Link>
            <ChevronRight style={{ width: 12, height: 12, opacity: 0.5 }} />
            {stream && <><Link href={`/classes/${cls.id}/${stream.id}`} style={{ color: "var(--md-primary)", textDecoration: "none" }}>{stream.name}</Link><ChevronRight style={{ width: 12, height: 12, opacity: 0.5 }} /></>}
            <span style={{ opacity: 0.7 }}>{subject.name}</span>
          </div>
          <h1 className="md-headline-large" style={{ fontWeight: 700, color: "var(--md-on-primary-container)", margin: 0 }}>{subject.name}</h1>
        </div>
      </section>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px" }}>
        <div className="md-card md-card-filled" style={{ padding: 14, marginBottom: 20 }}>
          <p className="md-body-small" style={{ color: "var(--md-on-surface-variant)", margin: 0 }}>Click on any chapter to view exercises and summaries.</p>
        </div>

        {chapters.length > 0 ? (
          <div className="md-table-container">
            <table className="md-table">
              <thead>
                <tr>
                  <th style={{ width: 50 }}>#</th>
                  <th>Chapter</th>
                  <th style={{ width: 80 }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {chapters.map((ch, i) => (
                  <tr key={ch.id}>
                    <td>
                      <span style={{ display: "inline-flex", width: 28, height: 28, alignItems: "center", justifyContent: "center", borderRadius: 14, fontSize: 12, fontWeight: 700, background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
                        {i + 1}
                      </span>
                    </td>
                    <td>
                      <Link href={`/classes/${cls.id}/${streamId}/${subject.id}/${ch.id}`} style={{ fontWeight: 600, color: "var(--md-primary)", textDecoration: "none" }}>
                        {ch.name}
                      </Link>
                    </td>
                    <td>
                      <Link href={`/classes/${cls.id}/${streamId}/${subject.id}/${ch.id}`} className="md-btn md-btn-text" style={{ fontSize: 12, height: 28, padding: "0 8px" }}>
                        Exercise <FileText style={{ width: 12, height: 12 }} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="md-card md-card-outlined" style={{ padding: 40, textAlign: "center" }}>
            <p className="md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>No chapters yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
