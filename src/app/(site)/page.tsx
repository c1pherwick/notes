import Link from "next/link";
import {
  GraduationCap,
  BookOpen,
  ClipboardList,
  Newspaper,
} from "lucide-react";
import type { Metadata } from "next";
import { getContent } from "@/lib/store";
import { AdUnit } from "@/components/ads/ad-unit";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "NEB Plus 2 Notes – Notes for Grade 11, 12 & beyond",
  description:
    "NEB Plus 2 Notes is a trusted resource site, a learning platform with educational and learning resources for students studying in Class 11 and 12 in Nepal.",
};

export default async function Home() {
  const content = await getContent();
  const byClass = content.classes
    .slice()
    .sort((a, b) => a.createdAt - b.createdAt)
    .map((cls) => {
      const subjects = content.subjects
        .filter((s) => s.classId === cls.id)
        .map((s) => ({ ...s, streamId: s.streamId ?? content.streams.find((st) => st.classId === cls.id)?.id }));
      const chapterIds = content.chapters
        .filter((c) => subjects.some((s) => s.id === c.subjectId))
        .map((c) => c.id);
      const noteCount = content.notes.filter(
        (n) => chapterIds.includes(n.chapterId) && n.published !== false,
      ).length;
      const qCount = content.questions.filter((q) =>
        chapterIds.includes(q.chapterId),
      ).length;
      return { cls, subjects, noteCount, qCount };
    });

  return (
    <div className="min-h-screen">
      {/* ── Hero Section ── */}
      <section className="bg-[#f9f9f9] dark:bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              NEB Plus 2 Notes
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              NEB Plus 2 Notes is a trusted resource site, a learning platform
              with educational and learning resources for students studying in
              Class 11 and 12 in Nepal. Our primary goal is to provide free and
              quality educational resources and to improve the current
              educational method.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              For your safety and privacy, please go through our{" "}
              <Link href="/privacy" className="font-semibold text-primary hover:underline">
                Privacy Policy
              </Link>{" "}
              page if necessary.
            </p>
          </div>
        </div>
      </section>

      {/* In-content ad */}
      <AdUnit slot="home-top" className="max-w-3xl" />

      {/* ── Key Features ── */}
      <section className="bg-white dark:bg-background">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <h2 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Key Features
          </h2>
          <p className="mt-2 text-center text-muted-foreground">
            Get quality notes of all subjects free of cost for Plus 2 students
            at one place.
          </p>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-secondary">
                <BookOpen className="h-9 w-9 text-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-foreground">
                PDF Books
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                PDF of books like text books, Old is Gold Reference Book, Manual
                of Question Bank, Practical Books and more.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-secondary">
                <ClipboardList className="h-9 w-9 text-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-foreground">
                Notes
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Collection of hand-written, authentic and genuine notes. Written
                in simple language which makes it easy to remember.
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full border-[3px] border-secondary">
                <Newspaper className="h-9 w-9 text-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-foreground">
                Model Questions
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Collection of model questions, past questions with marking scheme
                and their solution according to the new curriculum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quote Section ── */}
      <section className="bg-[#f9f9f9] dark:bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-center text-xl font-semibold leading-relaxed text-foreground sm:text-2xl">
            &quot;Education is the most powerful weapon which you can use to
            change the world&quot;
          </p>
          <p className="mt-3 text-right text-sm text-muted-foreground">
            — Nelson Mandela
          </p>
        </div>
      </section>

      {/* ── Browse Classes ── */}
      <section className="bg-white dark:bg-background">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:pb-16 sm:pt-10 lg:px-8">
          {byClass.map(({ cls, subjects, noteCount, qCount }) => (
            <div key={cls.id} className="mb-10">
              <h2 className="mb-5 text-2xl font-bold text-foreground">
                {cls.name}
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {subjects.map((subject) => (
                  <Link
                    key={subject.id}
                    href={`/classes/${cls.id}/${subject.streamId}/${subject.id}`}
                    className="group block"
                  >
                    <div className="rounded-lg bg-[#f2f2f2] p-6 transition-all hover:bg-[#e0e0e0] dark:bg-card dark:hover:bg-accent/20">
                      <h3 className="text-lg font-bold text-primary group-hover:underline">
                        {subject.name} Guide
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Model Questions | Notes | MCQs | Important Questions
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {byClass.length === 0 && (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
              <GraduationCap className="h-8 w-8 text-muted-foreground/50" />
              <p className="mt-3 text-sm text-muted-foreground">
                No classes published yet. Check back soon.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="bg-[#f9f9f9] dark:bg-card">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="rounded-xl border bg-white p-6 shadow-sm dark:bg-card">
            <p className="text-sm text-muted-foreground">
              <span className="font-bold text-foreground">How it works:</span>{" "}
              Class → Subject → Chapter. Every chapter has tabs for{" "}
              <span className="font-semibold text-foreground">Notes</span>,{" "}
              <span className="font-semibold text-foreground">MCQs</span>,{" "}
              <span className="font-semibold text-foreground">
                Important Questions
              </span>{" "}
              and{" "}
              <span className="font-semibold text-foreground">
                Model Questions
              </span>{" "}
              (model and past-paper questions grouped by paper, model questions
              tagged inside). Notes can be typed directly or embedded from Google
              Drive.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
