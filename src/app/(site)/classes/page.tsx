import Link from "next/link";
import { getContent } from "@/lib/store";
import { GraduationCap, BookOpen } from "lucide-react";

export const metadata = { title: "Classes", description: "Browse NEB Class 11 and Class 12 notes." };

export default async function ClassesPage() {
  let classes: { id: string; name: string; description: string }[] = [];
  try {
    const c = await getContent();
    classes = c.classes.map((x) => ({ id: x.id, name: x.name, description: x.description ?? "" }));
  } catch {
    classes = [
      { id: "class-11", name: "Class 11", description: "Compulsory English and Nepali notes." },
      { id: "class-12", name: "Class 12", description: "Compulsory English and Nepali notes." },
    ];
  }

  return (
    <div>
      <section style={{ background: "linear-gradient(135deg, var(--md-primary-container), var(--md-secondary-container))", padding: "56px 16px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h1 className="md-display-small" style={{ fontWeight: 700, color: "var(--md-on-primary-container)", margin: 0 }}>Classes</h1>
          <p className="md-body-large" style={{ marginTop: 12, color: "var(--md-on-primary-container)", opacity: 0.85 }}>Select your class to access notes and study materials.</p>
        </div>
      </section>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 16px", display: "grid", gap: 12 }}>
        {classes.map((c, i) => (
          <Link key={c.id} href={`/classes/${c.id}`} style={{ textDecoration: "none" }}>
            <div className="md-card md-card-elevated" style={{ padding: 20, display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div className="md-stat-card-icon" style={{ background: i === 0 ? "var(--md-primary-container)" : "var(--md-tertiary-container)", color: i === 0 ? "var(--md-primary)" : "var(--md-tertiary)" }}>
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <div className="md-title-large" style={{ fontWeight: 700, color: "var(--md-on-surface)" }}>{c.name}</div>
                {c.description && <div className="md-body-small" style={{ marginTop: 4, color: "var(--md-on-surface-variant)" }}>{c.description}</div>}
                <div style={{ marginTop: 8 }}><span className="md-badge md-badge-filled"><BookOpen className="h-3 w-3" /> View Notes</span></div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
