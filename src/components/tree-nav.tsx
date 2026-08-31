"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { GraduationCap, ChevronDown, ChevronRight, BookOpen, FileText, CheckCircle2, ClipboardList, Star } from "lucide-react";
import type { Content } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface NavState {
  classId?: string;
  subjectId?: string;
  chapterId?: string;
}

export function TreeNav({
  content,
  state,
  className,
}: {
  content: Content;
  state: NavState;
  className?: string;
}) {
  const { classes, streams, subjects, chapters, notes, questions } = content;
  const [toggled, setToggled] = useState<Set<string>>(new Set());

  const activeStream =
    state.subjectId && subjects.find((s) => s.id === state.subjectId)?.streamId;

  const openIds = useMemo(() => {
    const set = new Set(toggled);
    if (state.classId) set.add(state.classId);
    if (state.subjectId) set.add(state.subjectId);
    if (activeStream) set.add(activeStream);
    return set;
  }, [toggled, state.classId, state.subjectId, activeStream]);

  const toggle = (id: string) =>
    setToggled((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const grouped = useMemo(() => {
    return classes
      .slice()
      .sort((a, b) => a.createdAt - b.createdAt)
      .map((cls) => {
        const classStreams = streams.filter((s) => s.classId === cls.id);
        return {
          cls,
          streams: classStreams
            .slice()
            .sort((a, b) => a.createdAt - b.createdAt)
            .map((stream) => ({
              stream,
              subjects: subjects
                .filter((s) => s.classId === cls.id && (s.streamId ?? stream.id) === stream.id)
                .sort((x, y) => x.createdAt - y.createdAt)
                .map((s) => ({
                  subject: s,
                  chapters: chapters.filter((c) => c.subjectId === s.id),
                })),
            })),
        };
      });
  }, [classes, streams, subjects, chapters]);

  return (
    <nav className={cn("space-y-1 text-sm", className)} aria-label="Class tree">
      {grouped.map(({ cls, streams: classStreams }) => {
        const isOpen = openIds.has(cls.id);
        const clsNotes = classStreams.flatMap((g) =>
          g.subjects.flatMap((s) =>
            s.chapters.map((c) => {
              const nc = notes.filter((n) => n.chapterId === c.id).length;
              const nq = questions.filter((q) => q.chapterId === c.id).length;
              return nc + nq;
            }),
          ),
        ).reduce((a, b) => a + b, 0);
        return (
          <div key={cls.id}>
            <div
              className={cn(
                "flex items-center gap-2 rounded-lg px-2 py-1.5 font-semibold",
                state.classId === cls.id ? "bg-primary/10 text-primary" : "text-foreground",
              )}
            >
              <button
                type="button"
                aria-label={isOpen ? "Collapse" : "Expand"}
                className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:bg-primary/10 hover:text-primary"
                onClick={() => toggle(cls.id)}
              >
                {isOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
              </button>
              <Link href={`/classes/${cls.id}`} className="flex min-w-0 flex-1 items-center gap-2 hover:underline">
                <GraduationCap className="h-4 w-4 shrink-0 text-primary" />
                <span className="truncate">{cls.name}</span>
              </Link>
              <span className="text-[11px] text-muted-foreground">{clsNotes}</span>
            </div>

            {isOpen && (
              <div className="ml-[14px] mt-0.5 space-y-0.5 border-l border-border pl-3">
                {classStreams.map(({ stream, subjects: groupSubjects }) => {
                  const stOpen = openIds.has(stream.id);
                  return (
                    <div key={stream.id}>
                      <div
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-2 py-1 text-[13px] font-medium",
                          state.classId === cls.id && activeStream === stream.id
                            ? "text-primary"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        <button
                          type="button"
                          aria-label={stOpen ? "Collapse" : "Expand"}
                          className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:bg-primary/10 hover:text-primary"
                          onClick={() => toggle(stream.id)}
                        >
                          {stOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                        </button>
                        <Link href={`/classes/${cls.id}/${stream.id}`} className="flex min-w-0 flex-1 items-center gap-2 hover:underline">
                          <span className="truncate">{stream.name}</span>
                        </Link>
                      </div>

                      {stOpen &&
                        groupSubjects.map(({ subject, chapters: subjectChapters }) => {
                          const sOpen = openIds.has(subject.id);
                          const streamId = subject.streamId ?? stream.id;
                          const subjNotes = subjectChapters.reduce(
                            (acc, c) =>
                              acc +
                              notes.filter((n) => n.chapterId === c.id).length +
                              questions.filter((q) => q.chapterId === c.id).length,
                            0,
                          );
                          return (
                            <div key={subject.id} className="ml-[10px] mt-0.5 space-y-0.5 border-l border-border pl-3">
                              <div
                                className={cn(
                                  "flex items-center gap-2 rounded-lg px-2 py-1 text-[13px]",
                                  state.subjectId === subject.id
                                    ? "bg-primary/10 font-semibold text-primary"
                                    : "text-muted-foreground hover:text-foreground",
                                )}
                              >
                                {subjectChapters.length > 0 && (
                                  <button
                                    type="button"
                                    aria-label={sOpen ? "Collapse" : "Expand"}
                                    className="flex h-5 w-5 items-center justify-center rounded text-muted-foreground hover:bg-primary/10 hover:text-primary"
                                    onClick={() => toggle(subject.id)}
                                  >
                                    {sOpen ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                                  </button>
                                )}
                                {subjectChapters.length === 0 && <span className="h-5 w-5" />}
                                <Link href={`/classes/${cls.id}/${streamId}/${subject.id}`} className="flex min-w-0 flex-1 items-center gap-2 hover:underline">
                                  <BookOpen className={cn("h-3.5 w-3.5 shrink-0", state.subjectId === subject.id ? "text-primary" : "text-muted-foreground")} />
                                  <span className="truncate">{subject.name}</span>
                                </Link>
                                <span className="text-[11px] text-muted-foreground">{subjNotes}</span>
                              </div>

                              {sOpen && (
                                <div className="ml-[22px] mt-0.5 space-y-0.5 border-l border-border pl-3">
                                  {subjectChapters.map((chapter) => {
                                    const isCurrent = state.chapterId === chapter.id;
                                    const cats = content.categories.filter((cat) => cat.chapterId === chapter.id);
                                    const qs = questions.filter((q) => q.chapterId === chapter.id);
                                    const ns = notes.filter((n) => n.chapterId === chapter.id);
                                    return (
                                      <div key={chapter.id}>
                                        <Link
                                          href={`/classes/${cls.id}/${streamId}/${subject.id}/${chapter.id}`}
                                          className={cn(
                                            "flex items-center gap-2 rounded-lg px-2 py-1 text-[13px]",
                                            isCurrent
                                              ? "bg-primary/10 font-semibold text-primary"
                                              : "text-muted-foreground hover:text-foreground",
                                          )}
                                        >
                                          <FileText className={cn("h-3.5 w-3.5 shrink-0", isCurrent ? "text-primary" : "")} />
                                          <span className="truncate">{chapter.name}</span>
                                          <span className="ml-auto flex items-center gap-1 text-[10px] text-muted-foreground">
                                            {ns.length > 0 && <CheckCircle2 className="h-3 w-3 text-success" />}
                                          </span>
                                        </Link>
                                        {isCurrent && cats.length > 0 && (
                                          <div className="ml-[22px] mt-1 space-y-1 pb-1">
                                            {cats.map((cat) => {
                                              const inCats = ns.filter((n) => n.categoryId === cat.id).length +
                                                qs.filter((q) => q.categoryId === cat.id).length;
                                              return (
                                                <span key={cat.id} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                                  <span className="h-1 w-1 rounded-full bg-primary" />
                                                  {cat.name}
                                                  {inCats > 0 && <span className="text-[10px]">({inCats})</span>}
                                                </span>
                                              );
                                            })}
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      {stOpen && groupSubjects.length === 0 && (
                        <p className="px-2 py-1 text-xs text-muted-foreground">No subjects yet.</p>
                      )}
                    </div>
                  );
                })}
                {classStreams.length === 0 && (
                  <p className="px-2 py-1 text-xs text-muted-foreground">No streams yet.</p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export function ChapterCounts({ content, chapterId }: { content: Content; chapterId: string }) {
  const qs = content.questions.filter((q) => q.chapterId === chapterId);
  const mcq = qs.filter((q) => q.kind === "mcq").length;
  const modelPast = qs.filter((q) => q.kind === "model" || q.kind === "past").length;
  const important = qs.filter((q) => q.kind === "important").length;
  const notes = content.notes.filter((n) => n.chapterId === chapterId).length;
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
      <span className="inline-flex items-center gap-1"><FileText className="h-3.5 w-3.5" /> {notes} notes</span>
      <span className="inline-flex items-center gap-1"><ClipboardList className="h-3.5 w-3.5" /> {mcq} MCQs</span>
      <span className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5" /> {modelPast} model/past</span>
      <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" /> {important} important</span>
    </div>
  );
}
