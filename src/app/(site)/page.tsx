import Link from "next/link";
import {
  BookOpen, ClipboardList, Newspaper, GraduationCap, ArrowRight, CheckCircle,
  Zap, Shield, Globe, Star, Download, Clock, Award, Users, FileText, Sparkles,
  Layers, Trophy,
} from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { AdUnit, AutoRelaxedAd } from "@/components/ads/ad-unit";
import { subjectUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "NEB Notes – Free Class 11 & 12 Notes, Model Questions Nepal",
  description: "Free NEB Notes for Class 11 & Class 12 students in Nepal. Quality notes, MCQs, model questions, past papers for Science, Management, Humanities.",
  alternates: { canonical: "https://nebnotes.tech" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "What is NEB?", acceptedAnswer: { "@type": "Answer", text: "NEB stands for National Examinations Board, Nepal. It conducts examinations for Grade 11 and 12 (Plus 2)." } },
    { "@type": "Question", name: "Are NEB notes free?", acceptedAnswer: { "@type": "Answer", text: "Yes, all notes on this site are completely free for students." } },
    { "@type": "Question", name: "How do I find class 12 notes?", acceptedAnswer: { "@type": "Answer", text: "Select Class 12, choose your stream (Science, Management, or Humanities), then pick a subject and chapter." } },
    { "@type": "Question", name: "What subjects are covered?", acceptedAnswer: { "@type": "Answer", text: "We cover Compulsory English, Compulsory Nepali, Physics, Chemistry, Biology, Mathematics, Accountancy, Economics, and more." } },
  ],
};

export default async function Home() {
  const content = await getContent();
  const totalNotes = content.notes.filter((n) => n.published !== false).length;
  const totalQuestions = content.questions.length;
  const totalChapters = content.chapters.length;
  const totalSubjects = content.subjects.length;

  const byClass = content.classes
    .slice()
    .sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt)
    .map((cls) => {
      const subjects = content.subjects
        .filter((s) => s.classId === cls.id)
        .sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt);
      const chapterIds = content.chapters.filter((c) => subjects.some((s) => s.id === c.subjectId)).map((c) => c.id);
      const noteCount = content.notes.filter((n) => chapterIds.includes(n.chapterId) && n.published !== false).length;
      const qCount = content.questions.filter((q) => chapterIds.includes(q.chapterId)).length;
      return { cls, subjects, noteCount, qCount };
    });

  const totalUsers = 12000;
  const totalPapers = content.questions.filter((q) => q.kind === "past" || q.kind === "model").length;

  const stats = [
    { label: "Classes", value: content.classes.length, icon: GraduationCap, bg: "var(--md-primary-container)", fg: "var(--md-on-primary-container)" },
    { label: "Subjects", value: totalSubjects, icon: BookOpen, bg: "var(--md-tertiary-container)", fg: "var(--md-on-tertiary-container)" },
    { label: "Notes", value: totalNotes, icon: FileText, bg: "var(--md-secondary-container)", fg: "var(--md-on-secondary-container)" },
    { label: "Questions", value: totalQuestions, icon: ClipboardList, bg: "var(--md-error-container)", fg: "var(--md-on-error-container)" },
  ];

  const steps = [
    { step: "01", title: "Choose a Class", desc: "Select Class 11 or Class 12, then your stream — Science, Management, or Humanities.", icon: GraduationCap, color: "var(--md-primary)" },
    { step: "02", title: "Pick a Subject", desc: "Browse Physics, Chemistry, English, Math, and more to find exactly what you need.", icon: BookOpen, color: "var(--md-tertiary)" },
    { step: "03", title: "Study & Practice", desc: "Read notes, attempt MCQs, review important questions, and practice model questions.", icon: Award, color: "var(--md-warning)" },
  ];

  const features = [
    { icon: FileText, title: "PDF Books", desc: "Textbooks, Old is Gold, Reference Books and Practical Books — all in one place.", bg: "var(--md-primary-container)", fg: "var(--md-on-primary-container)" },
    { icon: ClipboardList, title: "Hand-written Notes", desc: "Authentic notes in simple language for easy understanding and quick revision.", bg: "var(--md-tertiary-container)", fg: "var(--md-on-tertiary-container)" },
    { icon: Newspaper, title: "Model Questions", desc: "Model questions and past papers aligned to the new 2082 curriculum.", bg: "var(--md-warning-container)", fg: "#3e2e00" },
    { icon: Star, title: "MCQs", desc: "Practice multiple choice questions with instant feedback and explanations.", bg: "var(--md-error-container)", fg: "var(--md-on-error-container)" },
    { icon: Clock, title: "Important Questions", desc: "High-priority questions most likely to appear in your exams this year.", bg: "var(--md-primary-container)", fg: "var(--md-on-primary-container)" },
    { icon: Download, title: "Google Drive Notes", desc: "Read online or download notes from Google Drive for offline study any time.", bg: "var(--md-tertiary-container)", fg: "var(--md-on-tertiary-container)" },
  ];

  const why = [
    { icon: CheckCircle, title: "Curriculum Aligned", desc: "Follows the NEB 2082 syllabus exactly", color: "var(--md-success)" },
    { icon: Zap, title: "Fast & Free", desc: "Instant access with no hidden costs", color: "var(--md-primary)" },
    { icon: Shield, title: "Quality Content", desc: "Reviewed by experienced educators", color: "var(--md-warning)" },
    { icon: Globe, title: "Always Updated", desc: "New content added continuously", color: "#9334e6" },
  ];

  return (
    <div className="min-h-screen" style={{ background: "var(--md-surface)" }}>

      {/* ═══ Hero — M3 Expressive ═══ */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(160deg, var(--md-primary-container) 0%, var(--md-surface) 60%, var(--md-tertiary-container) 120%)" }}>
        <div className="pointer-events-none absolute inset-0">
          {/* Expressive blobs */}
          <div className="absolute -top-20 -right-20 h-[600px] w-[600px] rounded-full" style={{ background: "radial-gradient(circle, rgba(103,80,164,0.15) 0%, transparent 65%)" }} />
          <div className="absolute bottom-0 -left-24 h-[500px] w-[500px] rounded-full" style={{ background: "radial-gradient(circle, rgba(125,82,96,0.1) 0%, transparent 65%)" }} />
          <div className="absolute top-1/4 left-1/3 h-[300px] w-[300px] rounded-full" style={{ background: "radial-gradient(circle, rgba(213,188,255,0.12) 0%, transparent 60%)" }} />
          {/* Grid pattern overlay */}
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(103,80,164,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8 sm:pt-28">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="inline-flex items-center gap-2.5 rounded-full px-5 py-2 md-label-medium mb-8" style={{ background: "var(--md-surface)", color: "var(--md-primary)", boxShadow: "var(--md-elevation-1)", fontWeight: 600 }}>
                <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: "var(--md-primary)" }} />
                Free for all NEB students · 2082 Curriculum
              </div>
              <h1 className="md-display-small sm:md-display-medium md:md-display-large tracking-tight" style={{ color: "var(--md-on-surface)", lineHeight: 1.1 }}>
                NEB Plus 2{" "}
                <span style={{ color: "var(--md-primary)" }}>Notes</span>
                <span style={{ color: "var(--md-tertiary)" }}>.</span>
              </h1>
              <p className="mt-6 max-w-xl md-body-large leading-relaxed" style={{ color: "var(--md-on-surface-variant)", fontSize: 18 }}>
                A trusted learning platform with free notes, MCQs, model questions,
                and past papers for Class 11 &amp; 12 students in Nepal — quality
                content prepared by experienced educators.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/classes" className="md-btn md-btn-filled md-btn-icon-auto" style={{ boxShadow: "var(--md-elevation-2)", height: 48, padding: "0 32px", fontSize: 15 }}>
                  Browse Classes <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/about" className="md-btn md-btn-tonal" style={{ height: 48, padding: "0 28px", fontSize: 15 }}>About Us</Link>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 md-label-medium" style={{ color: "var(--md-on-surface-variant)" }}>
                <span className="flex items-center gap-2.5"><Users className="h-5 w-5" style={{ color: "var(--md-primary)" }} /> {totalUsers.toLocaleString()}+ learners</span>
                <span className="flex items-center gap-2.5"><Star className="h-5 w-5" style={{ color: "var(--md-warning)" }} /> Loved by students</span>
              </div>
            </div>

            {/* Floating stat cards — Expressive */}
            <div className="relative hidden lg:block">
              <div className="md-card md-card-elevated p-7" style={{ boxShadow: "var(--md-elevation-3)", transform: "rotate(2deg)", borderRadius: 24, background: "linear-gradient(135deg, var(--md-surface) 0%, var(--md-primary-container) 200%)" }}>
                <div className="flex items-center gap-5">
                  <div className="md-stat-card-icon" style={{ width: 56, height: 56, borderRadius: 20, background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
                    <Trophy className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="md-headline-medium" style={{ color: "var(--md-on-surface)", fontWeight: 700, lineHeight: 1 }}>{totalNotes}+</div>
                    <div className="md-label-medium" style={{ color: "var(--md-on-surface-variant)", marginTop: 4 }}>Free Notes</div>
                  </div>
                </div>
              </div>
              <div className="md-card md-card-elevated mt-6 p-7" style={{ boxShadow: "var(--md-elevation-3)", transform: "rotate(-2deg)", borderRadius: 24, background: "linear-gradient(135deg, var(--md-surface) 0%, var(--md-error-container) 200%)" }}>
                <div className="flex items-center gap-5">
                  <div className="md-stat-card-icon" style={{ width: 56, height: 56, borderRadius: 20, background: "var(--md-error-container)", color: "var(--md-error)" }}>
                    <ClipboardList className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="md-headline-medium" style={{ color: "var(--md-on-surface)", fontWeight: 700, lineHeight: 1 }}>{totalQuestions}+</div>
                    <div className="md-label-medium" style={{ color: "var(--md-on-surface-variant)", marginTop: 4 }}>Practice Questions</div>
                  </div>
                </div>
              </div>
              <div className="md-card md-card-elevated mt-6 p-7" style={{ boxShadow: "var(--md-elevation-3)", transform: "rotate(1deg)", borderRadius: 24, background: "linear-gradient(135deg, var(--md-surface) 0%, var(--md-tertiary-container) 200%)" }}>
                <div className="flex items-center gap-5">
                  <div className="md-stat-card-icon" style={{ width: 56, height: 56, borderRadius: 20, background: "var(--md-tertiary-container)", color: "var(--md-tertiary)" }}>
                    <Newspaper className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="md-headline-medium" style={{ color: "var(--md-on-surface)", fontWeight: 700, lineHeight: 1 }}>{totalPapers}+</div>
                    <div className="md-label-medium" style={{ color: "var(--md-on-surface-variant)", marginTop: 4 }}>Model & Past Papers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Stats bar — M3 Expressive ═══ */}
      <section style={{ borderTop: "1px solid var(--md-outline-variant)", borderBottom: "1px solid var(--md-outline-variant)", background: "var(--md-surface-container-lowest)" }}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center group" style={{ padding: "24px 16px", borderRadius: 24, background: "var(--md-surface)", border: "1px solid var(--md-outline-variant)", boxShadow: "var(--md-elevation-1)", transition: "all 200ms cubic-bezier(0.2,0,0,1)" }}>
                <div className="mx-auto mb-3" style={{ width: 52, height: 52, borderRadius: 18, background: s.bg, color: s.fg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <s.icon className="h-6 w-6" />
                </div>
                <div style={{ fontSize: 32, fontWeight: 800, fontVariantNumeric: "tabular-nums", color: "var(--md-on-surface)", lineHeight: 1, letterSpacing: "-0.5px" }} className="md-count-up">{s.value}+</div>
                <div className="md-label-medium uppercase" style={{ color: "var(--md-on-surface-variant)", marginTop: 6 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <AdUnit className="mx-auto my-6 max-w-3xl" />

      {/* ═══ How it works ═══ */}
      <section style={{ borderBottom: "1px solid var(--md-outline-variant)" }}>
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="md-badge md-badge-tonal mb-3">Getting started</span>
            <h2 className="md-headline-large tracking-tight" style={{ color: "var(--md-on-surface)" }}>
              How it <span style={{ color: "var(--md-primary)" }}>works</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>
              Three simple steps to access all your study materials.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="md-card md-card-outlined relative overflow-hidden p-8 text-center" style={{ borderRadius: 24 }}>
                <div className="absolute -right-4 -top-8" style={{ fontSize: 80, fontWeight: 800, color: `${s.color}12`, lineHeight: 1 }}>{s.step}</div>
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center" style={{ borderRadius: 24, background: `${s.color}15`, color: s.color }}>
                  <s.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2.5 md-title-large" style={{ color: "var(--md-on-surface)", fontWeight: 600 }}>{s.title}</h3>
                <p className="md-body-medium leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Features ═══ */}
      <section style={{ borderBottom: "1px solid var(--md-outline-variant)", background: "var(--md-surface-dim)" }}>
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="md-badge md-badge-tonal mb-3">Everything you need</span>
            <h2 className="md-headline-large tracking-tight" style={{ color: "var(--md-on-surface)" }}>
              Why <span style={{ color: "var(--md-primary)" }}>NEB Notes</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>
              Quality study materials for every subject — completely free, always.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="md-card md-card-elevated group p-7 md-state-layer" style={{ borderRadius: 24, transition: "all 200ms cubic-bezier(0.2,0,0,1)" }}>
                <div className="mb-5 transition-transform duration-300 group-hover:scale-110" style={{ width: 56, height: 56, borderRadius: 20, background: f.bg, color: f.fg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2.5 md-title-medium" style={{ color: "var(--md-on-surface)", fontWeight: 600 }}>{f.title}</h3>
                <p className="md-body-medium leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Why choose us ═══ */}
      <section style={{ borderBottom: "1px solid var(--md-outline-variant)" }}>
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="md-headline-medium tracking-tight" style={{ color: "var(--md-on-surface)" }}>
              Built for <span style={{ color: "var(--md-primary)" }}>success</span>
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {why.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="md-stat-card-icon shrink-0" style={{ background: `${f.color}18`, color: f.color }}>
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="md-label-large" style={{ color: "var(--md-on-surface)" }}>{f.title}</h4>
                  <p className="mt-0.5 md-body-small" style={{ color: "var(--md-on-surface-variant)" }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Browse Classes ═══ */}
      <section style={{ borderBottom: "1px solid var(--md-outline-variant)", background: "var(--md-surface-container-low)" }}>
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="md-badge md-badge-tonal mb-3">Start learning</span>
              <h2 className="md-headline-large tracking-tight" style={{ color: "var(--md-on-surface)" }}>
                Browse <span style={{ color: "var(--md-primary)" }}>Classes</span>
              </h2>
              <p className="mt-2 md-body-medium" style={{ color: "var(--md-on-surface-variant)" }}>
                Select a class to explore its streams, subjects, and notes.
              </p>
            </div>
            <Link href="/classes" className="md-btn md-btn-outlined">All Classes <ArrowRight className="h-4 w-4" /></Link>
          </div>

          {byClass.length === 0 ? (
            <div className="md-card md-card-outlined flex flex-col items-center justify-center py-24 text-center">
              <GraduationCap className="h-14 w-14" style={{ color: "var(--md-outline)" }} />
              <p className="mt-4 md-body-large" style={{ color: "var(--md-on-surface-variant)" }}>No classes published yet.</p>
            </div>
          ) : (
            <div className="grid gap-6 lg:grid-cols-2">
              {byClass.map(({ cls, subjects, noteCount, qCount }) => (
                <div key={cls.id} className="md-card md-card-elevated overflow-hidden" style={{ boxShadow: "var(--md-elevation-1)", borderRadius: 24 }}>
                  <div className="flex items-center gap-4 border-b p-6" style={{ borderColor: "var(--md-outline-variant)" }}>
                    <div className="md-stat-card-icon" style={{ width: 52, height: 52, borderRadius: 18, background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="md-title-large" style={{ color: "var(--md-on-surface)", fontWeight: 600 }}>{cls.name}</h3>
                      {cls.description && <p className="truncate md-body-small" style={{ color: "var(--md-on-surface-variant)", marginTop: 2 }}>{cls.description}</p>}
                    </div>
                  </div>
                  <div className="flex gap-6 p-6 md-label-small" style={{ color: "var(--md-on-surface-variant)" }}>
                    <span className="flex items-center gap-1.5"><FileText className="h-4 w-4" /> {noteCount} notes</span>
                    <span className="flex items-center gap-1.5"><ClipboardList className="h-4 w-4" /> {qCount} questions</span>
                    <span className="flex items-center gap-1.5"><BookOpen className="h-4 w-4" /> {subjects.length} subjects</span>
                  </div>
                  <div className="grid gap-3 p-5 pt-0 sm:grid-cols-2">
                    {subjects.map((subject) => {
                      const stream = content.streams.find((s) => s.id === subject.streamId) || content.streams.find((s) => s.classId === cls.id) || { id: "", name: "General" };
                      return (
                        <Link key={subject.id} href={subjectUrl(cls, stream, subject)} className="group block">
                          <div className="md-card md-card-filled px-4 py-3 md-state-layer transition-all hover:shadow-[var(--md-elevation-1)]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="md-label-large truncate" style={{ color: "var(--md-on-surface)" }}>{subject.name}</span>
                              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" style={{ color: "var(--md-primary)" }} />
                            </div>
                            <p className="mt-1 md-body-small" style={{ color: "var(--md-on-surface-variant)" }}>Notes · MCQs · Models</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="border-t p-4 text-right" style={{ borderColor: "var(--md-outline-variant)" }}>
                    <Link href={`/classes/${cls.name.toLowerCase().replace(/\s+/g, "-")}`} className="md-btn md-btn-text">
                      Open {cls.name} <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <AdUnit className="mx-auto my-6 max-w-5xl" />

      {/* ═══ CTA / Testimonial ═══ */}
      <section style={{ borderBottom: "1px solid var(--md-outline-variant)", background: "linear-gradient(160deg, var(--md-secondary-container) 0%, var(--md-surface) 100%)" }}>
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-[var(--md-shape-full)]" style={{ background: "var(--md-surface)", boxShadow: "var(--md-elevation-2)" }}>
            <Sparkles className="h-7 w-7" style={{ color: "var(--md-primary)" }} />
          </div>
          <blockquote className="md-title-large font-medium italic leading-relaxed sm:md-headline-small" style={{ color: "var(--md-on-surface)" }}>
            &ldquo;Education is the most powerful weapon which you can use to change the world.&rdquo;
          </blockquote>
          <p className="mt-4 md-body-medium font-semibold" style={{ color: "var(--md-on-surface-variant)" }}>— Nelson Mandela</p>
          <div className="mt-8 flex justify-center">
            <Link href="/classes" className="md-btn md-btn-filled md-btn-icon-auto" style={{ boxShadow: "var(--md-elevation-2)" }}>
              Start Learning Free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ SEO Content ═══ */}
      <section>
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center gap-3">
            <div className="md-stat-card-icon" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
              <Layers className="h-5 w-5" />
            </div>
            <h2 className="md-headline-medium" style={{ color: "var(--md-on-surface)" }}>About NEB Notes</h2>
          </div>
          <div className="mt-5 space-y-4 md-body-large" style={{ color: "var(--md-on-surface-variant)" }}>
            <p>
              NEB Notes is a reliable resource hub and learning platform, offering educational resources for Class 11 and 12 students in Nepal. Our focus is on delivering high-quality and up-to-date notes in alignment with the latest curriculum prescribed by NEB (National Educational Board).
            </p>
            <p>
              We provide comprehensive study material for Compulsory English, Compulsory Nepali, Physics, Chemistry, Biology, Mathematics, Accountancy, Economics, and other subjects. Whether you need notes, MCQs, model questions, or past papers, NEB Notes has you covered.
            </p>
            <p>
              Each chapter includes organized tabs for <strong>Notes</strong>, <strong>MCQs</strong>, <strong>Important Questions</strong>, and <strong>Model Questions</strong>. Notes can be typed directly or embedded from Google Drive for easy access.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/classes" className="md-btn md-btn-text">Browse All Classes <ArrowRight className="h-3.5 w-3.5" /></Link>
            <Link href="/about" className="md-btn md-btn-text">About Us <ArrowRight className="h-3.5 w-3.5" /></Link>
            <Link href="/contact" className="md-btn md-btn-text">Contact Us <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </div>
      </section>

      <AutoRelaxedAd className="mx-auto max-w-3xl" />
    </div>
  );
}
