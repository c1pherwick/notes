"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FileText,
  BookOpen,
  ClipboardList,
  Newspaper,
  Star,
  CheckCircle2,
  XCircle,
  Info,
  ExternalLink,
  MoveUpRight,
  ChevronDown,
} from "lucide-react";
import type { Chapter, Content, Note, Question, Subject } from "@/lib/types";
import { isModel } from "@/lib/types";
import { cn, formatDate, driveOpenUrl, isDriveUrl, looksLikeHtml, slugify } from "@/lib/utils";
import { trackChapterView, trackTabSwitch, trackNoteView, trackMcqAnswer } from "@/lib/analytics";
import { getVariant, trackExposure, trackConversion } from "@/lib/ab-testing";
import { CardGridLayout, ListLayout, ReaderLayout } from "@/app/(site)/_components/note-layouts";

type PaperGroup = { id: string; name: string; items: Question[] };
import { Badge } from "@/components/ui/badge";
import { NoteTextView, DriveEmbed } from "@/app/(site)/_components/note-view";
import { ContentAd, InArticleAd, SectionBreakAd, StickyAd, AutoRelaxedAd } from "@/app/(site)/_components/ad-unit";

type TabKey = "notes" | "mcq" | "important" | "modelpast";

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: "notes", label: "Notes", icon: <BookOpen className="h-4 w-4" /> },
  { key: "mcq", label: "MCQs", icon: <ClipboardList className="h-4 w-4" /> },
  { key: "important", label: "Important", icon: <Star className="h-4 w-4" /> },
  { key: "modelpast", label: "Model Questions", icon: <Newspaper className="h-4 w-4" /> },
];

export function ChapterView({
  content,
  subject,
  chapter,
  classId: classIdProp,
  streamId,
}: {
  content: Content;
  subject: Subject;
  chapter: Chapter;
  classId?: string;
  streamId?: string;
}) {
  const [tab, setTab] = useState<TabKey>("notes");
  const classId = classIdProp ?? subject.classId;
  const subjectId = subject.id;
  const className = content.classes.find((c) => c.id === classId)?.name ?? "";

  // Track chapter view on mount
  useEffect(() => {
    trackChapterView({
      chapterName: chapter.name,
      subjectName: subject.name,
      className,
    });
  }, [chapter.name, subject.name, className]);

  const notes = useMemo(() => {
    return content.notes
      .filter((n) => n.chapterId === chapter.id && n.published !== false)
      .sort((a, b) => ((a as any).position ?? 0) - ((b as any).position ?? 0) || b.updatedAt - a.updatedAt);
  }, [content, chapter.id]);

  const mcqs = useMemo(
    () => content.questions.filter((q) => q.chapterId === chapter.id && q.kind === "mcq").slice().sort((a, b) => ((a as any).position ?? 0) - ((b as any).position ?? 0) || a.createdAt - b.createdAt),
    [content, chapter.id],
  );

  const modelPast = useMemo(() => {
    const list = content.questions
      .filter((q) => q.chapterId === chapter.id && (q.kind === "model" || q.kind === "past"))
      .slice()
      .sort((a, b) => ((a as any).position ?? 0) - ((b as any).position ?? 0) || a.createdAt - b.createdAt);
    const byPaper = new Map<string, Question[]>();
    for (const q of list) {
      const key = q.paper || (isModel(q) ? "Model Questions" : "Past Papers");
      const arr = byPaper.get(key) ?? [];
      arr.push(q);
      byPaper.set(key, arr);
    }
    return Array.from(byPaper.entries())
      .map(([name, items]) => ({
        id: slugify(name),
        name,
        items: items.sort((a, b) => (b.year ?? "").localeCompare(a.year ?? "")),
      }))
      .sort((a, b) => (b.items[0]?.year ?? "").localeCompare(a.items[0]?.year ?? ""));
  }, [content, chapter.id]);

  const important = useMemo(
    () =>
      content.questions
        .filter((q) => q.chapterId === chapter.id && q.kind === "important")
        .slice()
        .sort((a, b) => ((a as any).position ?? 0) - ((b as any).position ?? 0) || (b.marks ?? 0) - (a.marks ?? 0) || a.createdAt - b.createdAt),
    [content, chapter.id],
  );

  const counts = {
    notes: notes.length,
    mcq: mcqs.length,
    modelpast: modelPast.reduce((a, g) => a + g.items.length, 0),
    important: important.length,
  };

  return (
    <div className="min-w-0">
      <header className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">{subject.name}</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{chapter.name}</h1>
        {chapter.description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{chapter.description}</p>
        )}
      </header>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Chapter content"
        className="sticky top-16 z-10 -mx-4 mb-8 overflow-x-auto border-b border-border bg-white/80 px-4 backdrop-blur-xl/80 sm:mx-0 sm:px-0"
      >
        <div className="flex gap-0">
          {TABS.map((t) => {
            const active = tab === t.key;
            const count = counts[t.key];
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setTab(t.key);
                  trackTabSwitch({ chapterName: chapter.name, tabName: t.label });
                }}
                className={cn(
                  "relative flex items-center gap-1.5 whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors",
                  active ? "text-primary" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {t.icon}
                <span className="hidden sm:inline">{t.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[11px] font-bold",
                    active ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
                  )}
                >
                  {count}
                </span>
                {active && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="animate-in-fade">
        {tab === "notes" && <NotesPanel notes={notes} chapterName={chapter.name} subjectName={subject.name} className={className} />}
        {tab === "mcq" && <McqPanel mcqs={mcqs} chapterName={chapter.name} />}
        {tab === "important" && <ImportantPanel questions={important} />}
        {tab === "modelpast" && <ModelPastPanel classId={classId} streamId={streamId} subjectId={subjectId} chapter={chapter} groups={modelPast} />}
      </div>

      {/* Bottom ad after all tab content */}
      <SectionBreakAd />
      <AutoRelaxedAd className="max-w-3xl" />
      <StickyAd />
    </div>
  );
}

function NotesPanel({ notes, chapterName, subjectName, className: clsName }: { notes: Note[]; chapterName: string; subjectName: string; className: string }) {
  if (notes.length === 0) return <EmptyState label="No notes in this chapter yet." />;

  // A/B Test: note_layout
  const layoutVariant = getVariant("note_layout");

  // Track exposure on first render
  useMemo(() => {
    trackExposure("note_layout");
  }, []);

  const handleNoteOpen = (note: Note) => {
    trackConversion("note_layout", "note_open", 1);
    trackNoteView({
      noteId: note.id,
      noteTitle: note.title,
      chapterName,
      subjectName,
      className: clsName,
      noteKind: note.kind,
    });
  };

  // Render the appropriate layout based on variant
  if (layoutVariant === "list") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary">List View</span>
        </div>
        <ListLayout notes={notes} onOpen={handleNoteOpen} />
        <InArticleAd />
        <ContentAd />
      </div>
    );
  }

  if (layoutVariant === "reader") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-2 rounded-lg bg-primary/5 px-3 py-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Reader Mode</span>
        </div>
        <ReaderLayout notes={notes} onOpen={handleNoteOpen} />
        <SectionBreakAd />
        <ContentAd />
      </div>
    );
  }

  // Default: Card Grid (original layout)
  // Ad strategy: ad after every 2 notes for maximum viewability
  return (
    <div className="space-y-6">
      {notes.map((note, i) => (
        <div key={note.id} className="contents">
          <NoteCard note={note} chapterName={chapterName} subjectName={subjectName} className={clsName} />
          {/* In-article ad after every 2 notes */}
          {i > 0 && (i + 1) % 2 === 0 && i < notes.length - 1 && (
            <InArticleAd />
          )}
          {/* First ad after note 1 */}
          {i === 0 && notes.length > 2 && <ContentAd />}
        </div>
      ))}
      <ContentAd />
    </div>
  );
}

function NoteCard({ note, chapterName, subjectName, className: clsName }: { note: Note; chapterName: string; subjectName: string; className: string }) {
  // Track note view on mount
  useMemo(() => {
    trackNoteView({
      noteId: note.id,
      noteTitle: note.title,
      chapterName,
      subjectName,
      className: clsName,
      noteKind: note.kind,
    });
  }, [note.id, note.title, note.kind, chapterName, subjectName, clsName]);

  return (
    <div className="animate-in-fade overflow-hidden rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md sm:p-8">
      <div className="mb-4 flex items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 text-lg font-bold leading-snug text-foreground">
          <FileText className="h-5 w-5 shrink-0 text-primary" />
          {note.title}
        </h3>
        <Badge variant={note.kind === "drive" ? "success" : "secondary"}>
          {note.kind === "both" ? "Text + Drive" : note.kind === "drive" ? "Drive" : "Text"}
        </Badge>
      </div>
      <p className="mb-5 text-xs text-muted-foreground">Updated {formatDate(note.updatedAt)}</p>
      <NoteBody note={note} />
    </div>
  );
}

function NoteBody({ note }: { note: Note }) {
  const text = note.kind === "text" || note.kind === "both" ? note.content : "";
  const driveUrl = note.driveUrl ?? (note.kind === "drive" && isDriveUrl(note.content) ? note.content : "");
  if (!text.trim() && !driveUrl) return <p className="text-sm text-muted-foreground">No content in this note yet.</p>;

  // For long notes, split content and insert ad in the middle
  const isLongContent = text.length > 800;
  const splitPoint = isLongContent ? Math.floor(text.length / 2) : 0;
  const firstHalf = isLongContent ? text.slice(0, splitPoint) : "";
  const secondHalf = isLongContent ? text.slice(splitPoint) : "";

  return (
    <div className="space-y-4">
      {text.trim() ? (
        looksLikeHtml(text) ? (
          isLongContent ? (
            <>
              <div className="note-html" dangerouslySetInnerHTML={{ __html: firstHalf }} />
              <InArticleAd />
              <div className="note-html" dangerouslySetInnerHTML={{ __html: secondHalf }} />
            </>
          ) : (
            <div className="note-html" dangerouslySetInnerHTML={{ __html: text }} />
          )
        ) : (
          <NoteTextView content={text} />
        )
      ) : null}
      {driveUrl ? <DriveEmbed url={driveUrl} /> : null}
    </div>
  );
}

function McqPanel({ mcqs, chapterName }: { mcqs: Question[]; chapterName: string }) {
  const [answered, setAnswered] = useState<Record<string, string>>({});
  const total = mcqs.length;
  const done = Object.keys(answered).length;
  if (total === 0) return <EmptyState label="No MCQs for this chapter yet." />;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-xl bg-secondary/50 px-4 py-2.5 text-sm">
        <span className="text-muted-foreground">Try answering before peeking!</span>
        <span className="font-bold text-primary">{done}/{total}</span>
      </div>
      {mcqs.map((q, i) => (
        <div key={q.id} className="contents">
          <McqCard q={q} index={i} selected={answered[q.id]} onSelect={(k) => {
            setAnswered((s) => ({ ...s, [q.id]: k }));
            trackMcqAnswer({ chapterName, questionIndex: i, isCorrect: q.answer === k });
          }} />
          {/* Ad after 2nd MCQ for early engagement */}
          {i === 1 && mcqs.length > 4 && <InArticleAd />}
          {/* Ad every 4 MCQs after that */}
          {(i + 1) % 4 === 0 && i > 1 && i !== mcqs.length - 1 && <ContentAd />}
        </div>
      ))}
      {mcqs.length > 3 && <ContentAd />}
    </div>
  );
}

function McqCard({ q, index, selected, onSelect }: { q: Question; index: number; selected?: string; onSelect: (key: string) => void }) {
  const revealed = Boolean(selected);
  return (
    <div className="animate-in-fade overflow-hidden rounded-2xl border border-border bg-card p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{index + 1}</span>
        {q.marks ? <Badge variant="outline">{q.marks} mark{q.marks > 1 ? "s" : ""}</Badge> : null}
      </div>
      <p className="mb-4 text-sm font-semibold leading-6 text-foreground">{q.prompt}</p>
      <div className="grid gap-2">
        {(q.options ?? []).map((opt) => {
          const isCorrect = q.answer === opt.key;
          const isSelected = selected === opt.key;
          const state = !revealed ? "idle" : isSelected ? (isCorrect ? "correct" : "wrong") : (isCorrect ? "correct" : "idle");
          return (
            <button
              key={opt.key}
              type="button"
              disabled={revealed}
              onClick={() => onSelect(opt.key)}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition-all",
                state === "idle" && "border-border bg-background hover:border-primary/30 hover:bg-primary/5",
                state === "correct" && "border-success/30 bg-success/10 text-success",
                state === "wrong" && "border-destructive/30 bg-destructive/10 text-destructive",
                revealed && !isSelected && !isCorrect && "opacity-50",
              )}
            >
              <span className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                state === "correct" && "bg-success text-success-foreground",
                state === "wrong" && "bg-destructive text-destructive-foreground",
                state === "idle" && "bg-secondary text-muted-foreground",
              )}>
                {state === "correct" ? <CheckCircle2 className="h-4 w-4" /> : state === "wrong" ? <XCircle className="h-4 w-4" /> : opt.key}
              </span>
              <span>{opt.text}</span>
            </button>
          );
        })}
      </div>
      {revealed && (
        <div className={cn(
          "mt-3 flex items-start gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium",
          q.answer === selected ? "border-success/30 bg-success/5 text-success" : "border-warning/30 bg-warning/5 text-warning",
        )}>
          {q.answer === selected ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <Info className="mt-0.5 h-4 w-4 shrink-0" />}
          <div>
            <span className="font-bold">{q.answer === selected ? "Correct!" : `Correct answer: ${q.answer}`}</span>
            {q.explanation && <p className="mt-0.5 text-muted-foreground">{q.explanation}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function ModelPastPanel({ classId, subjectId, chapter, groups, streamId }: { classId: string; subjectId: string; chapter: Chapter; groups: PaperGroup[]; streamId?: string }) {
  if (groups.length === 0) return <EmptyState label="No model questions here yet." />;
  return (
    <div className="space-y-3">
      {groups.map((group, idx) => {
        const paperFile = group.items.find((q) => q.driveUrl)?.driveUrl;
        const openUrl = paperFile ? driveOpenUrl(paperFile) : null;
        const questions = group.items.filter((q) => q.prompt.trim());
        return (
          <div key={group.id} className="contents">
            <div className="animate-in-fade overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-md">
              <Link
                href={`/classes/${classId}/${streamId ?? subjectId}/${subjectId}/${chapter.id}/papers/${group.id}`}
                className="group flex items-center gap-3 px-5 py-4 transition-colors hover:bg-secondary/30"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Newspaper className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-foreground">{group.name}</span>
                    {isModel(group.items[0]) && <Badge variant="warning">Model</Badge>}
                    {group.items[0]?.year && <Badge variant="secondary">{group.items[0].year}</Badge>}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted-foreground">
                    {questions.length} question{questions.length === 1 ? "" : "s"}
                    {paperFile ? " · file attached" : ""}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  {openUrl && (
                    <a
                      href={openUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-lg border border-border px-2 py-1 text-xs font-semibold text-muted-foreground transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <ExternalLink className="h-3 w-3" /> Drive
                    </a>
                  )}
                  <MoveUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </span>
              </Link>
            </div>
            {/* Ad after first paper for early engagement */}
            {idx === 0 && groups.length > 2 && <InArticleAd />}
            {/* Ad every 3 papers after that */}
            {(idx + 1) % 3 === 0 && idx > 0 && idx !== groups.length - 1 && <ContentAd />}
          </div>
        );
      })}
      {groups.length > 2 && <ContentAd />}
    </div>
  );
}

function ImportantPanel({ questions }: { questions: Question[] }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const toggle = (id: string) => setOpen((prev) => { const next = new Set(prev); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  if (questions.length === 0) return <EmptyState label="No important questions pinned yet." />;
  return (
    <div className="space-y-3">
      {questions.map((q, i) => {
        const isOpen = open.has(q.id);
        return (
          <div key={q.id} className="contents">
            <div className="animate-in-fade overflow-hidden rounded-2xl border border-border bg-card">
              <button
                type="button"
                onClick={() => toggle(q.id)}
                className="flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-secondary/30"
                aria-expanded={isOpen}
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-warning/10 text-xs font-bold text-warning">{i + 1}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-1.5">
                    {q.marks ? <Badge variant="warning">{q.marks} marks</Badge> : null}
                    {q.tags.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
                  </span>
                  <span className="mt-1.5 block text-sm font-semibold leading-6 text-foreground">{q.prompt}</span>
                </span>
                <ChevronDown className={cn("mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")} />
              </button>
              {isOpen && (
                <div className="border-t border-border bg-secondary/20 px-5 py-4">
                  {q.answer ? (
                    <div className="text-sm leading-6 text-foreground">
                      <span className="mb-1 block text-[11px] font-bold uppercase tracking-widest text-primary">Answer</span>
                      <p className="whitespace-pre-line">{q.answer}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">No answer has been added yet.</p>
                  )}
                </div>
              )}
            </div>
            {/* Ad after first question for early engagement */}
            {i === 0 && questions.length > 3 && <InArticleAd />}
            {/* Ad every 5 questions after that */}
            {(i + 1) % 5 === 0 && i > 0 && i !== questions.length - 1 && <ContentAd />}
          </div>
        );
      })}
      {questions.length > 4 && <ContentAd />}
    </div>
  );
}

function EmptyState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed py-20 text-center">
      <BookOpen className="h-10 w-10 text-muted-foreground/30" />
      <p className="mt-3 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
