"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  GraduationCap,
  Plus,
  Pencil,
  Trash2,
  ChevronRight,
  ArrowLeft,
  LayoutDashboard,
  FileText,
  CheckCircle2,
  PenSquare,
  Settings,
  Bell,
  Search,
  ExternalLink,
  LogOut,
  Download,
  Eye,
  BookOpen,
  Layers,
} from "lucide-react";
import type { Chapter, ClassRoom, Content, Stream, Subject } from "@/lib/types";
import {
  saveClassApi,
  updateClassApi,
  deleteClassApi,
  saveStreamApi,
  updateStreamApi,
  deleteStreamApi,
  saveSubjectApi,
  updateSubjectApi,
  deleteSubjectApi,
  saveChapterApi,
  updateChapterApi,
  deleteChapterApi,
  resetContentApi,
} from "@/lib/api-client";
import { logoutAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input, Select } from "@/components/ui/input";
import { Field } from "@/components/admin/admin-form";
import { Modal } from "@/components/ui/modal";
import { Dropdown, DropdownItem } from "@/components/ui/dropdown";
import { NoticeBar, useAdminMutate } from "@/components/admin/admin-common";
import { AdminContent } from "@/components/admin/admin-content";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn, uid } from "@/lib/utils";

const ADMIN_NAME = "Yogesh";

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

function timeAgo(ms?: number): string {
  if (!ms) return "";
  const diff = Date.now() - ms;
  const m = Math.max(1, Math.round(diff / 60000));
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}

function classStats(content: Content, classId: string) {
  const subjects = content.subjects.filter((s) => s.classId === classId);
  const chapters = content.chapters.filter((c) =>
    subjects.some((s) => s.id === c.subjectId),
  );
  const chapterIds = new Set(chapters.map((c) => c.id));
  const notes = content.notes.filter((n) => chapterIds.has(n.chapterId));
  const questions = content.questions.filter((q) => chapterIds.has(q.chapterId));
  const published = notes.filter((n) => n.published !== false).length;
  const stamps = [
    ...subjects.map((s) => s.createdAt),
    ...chapters.map((c) => c.createdAt),
    ...notes.map((n) => Math.max(n.createdAt, n.updatedAt)),
    ...questions.map((q) => q.createdAt),
  ];
  return {
    subjects: subjects.length,
    chapters: chapters.length,
    notes: notes.length,
    published,
    drafts: notes.length - published,
    questions: questions.length,
    updated: stamps.length ? Math.max(...stamps) : 0,
  };
}

function subjectStats(content: Content, subjectId: string) {
  const chapters = content.chapters.filter((c) => c.subjectId === subjectId);
  const chapterIds = new Set(chapters.map((c) => c.id));
  const notes = content.notes.filter((n) => chapterIds.has(n.chapterId));
  const questions = content.questions.filter((q) => chapterIds.has(q.chapterId));
  const published = notes.filter((n) => n.published !== false).length;
  const stamps = [
    ...chapters.map((c) => c.createdAt),
    ...notes.map((n) => Math.max(n.createdAt, n.updatedAt)),
    ...questions.map((q) => q.createdAt),
  ];
  return {
    chapters: chapters.length,
    notes: notes.length,
    published,
    drafts: notes.length - published,
    questions: questions.length,
    updated: stamps.length ? Math.max(...stamps) : 0,
  };
}

function chapterStats(content: Content, chapterId: string) {
  const notes = content.notes.filter((n) => n.chapterId === chapterId);
  const questions = content.questions.filter((q) => q.chapterId === chapterId);
  const published = notes.filter((n) => n.published !== false).length;
  const stamps = [
    ...notes.map((n) => Math.max(n.createdAt, n.updatedAt)),
    ...questions.map((q) => q.createdAt),
  ];
  return {
    notes: notes.length,
    published,
    drafts: notes.length - published,
    mcqs: questions.filter((q) => q.kind === "mcq").length,
    important: questions.filter((q) => q.kind === "important").length,
    model: questions.filter((q) => q.kind === "model" || q.kind === "past").length,
    questions: questions.length,
    updated: stamps.length ? Math.max(...stamps) : 0,
  };
}

type DeleteTarget =
  | { kind: "class"; id: string; name: string }
  | { kind: "stream"; id: string; name: string }
  | { kind: "subject"; id: string; name: string }
  | { kind: "chapter"; id: string; name: string };

export function AdminDashboard({ initial }: { initial: Content }) {
  const [content, setContent] = useState<Content>(initial);
  const { busy, notice, run } = useAdminMutate();
  const router = useRouter();
  const pathname = usePathname();

  const segments = (pathname ?? "/admin").replace(/^\/admin\/?/, "").split("/").filter(Boolean);
  const selClassId = segments[0] ?? "";
  const selSubjectId = segments[1] ?? "";
  const selChapterId = segments[2] ?? "";

  const [search, setSearch] = useState("");
  const [classModal, setClassModal] = useState<{ editing: ClassRoom | null } | null>(null);
  const [streamModal, setStreamModal] = useState<{ editing: Stream | null } | null>(null);
  const [subjectModal, setSubjectModal] = useState<{ editing: Subject | null } | null>(null);
  const [chapterModal, setChapterModal] = useState<{ editing: Chapter | null } | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DeleteTarget | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const onSaved = (c: Content) => setContent(c);

  const selClass = content.classes.find((c) => c.id === selClassId) ?? null;
  const selSubject = selClass
    ? (content.subjects.find((s) => s.id === selSubjectId && s.classId === selClass.id) ?? null)
    : null;
  const selChapter = selSubject
    ? (content.chapters.find((c) => c.id === selChapterId && c.subjectId === selSubject.id) ?? null)
    : null;

  const viewChapter = !!selChapter;
  const viewSubject = !!selSubject && !selChapter;
  const viewClass = !!selClass && !selSubject;

  const openOverview = () => router.push("/admin");

  const openClass = (id: string) => router.push(`/admin/${id}`);

  const openSubject = (subject: Subject) =>
    router.push(`/admin/${selClassId}/${subject.id}`);

  const openChapter = (chapter: Chapter) =>
    router.push(`/admin/${selClassId}/${selSubjectId}/${chapter.id}`);

  const back = () => {
    if (viewChapter) router.push(`/admin/${selClassId}/${selSubjectId}`);
    else if (viewSubject) router.push(`/admin/${selClassId}`);
    else router.push("/admin");
  };

  const saveClassFromModal = async (draft: { name: string; description: string }) => {
    if (!draft.name.trim()) return;
    const editing = classModal?.editing ?? null;
    const next = await run(
      () =>
        editing
          ? updateClassApi(editing.id, {
              name: draft.name.trim(),
              description: draft.description.trim() || undefined,
            })
          : saveClassApi({
              id: uid(),
              name: draft.name.trim(),
              description: draft.description.trim() || undefined,
            }),
      editing ? "Class updated." : "Class created.",
    );
    if (next) {
      onSaved(next);
      setClassModal(null);
      if (!editing) {
        const created = next.classes.findLast((c) => c.name === draft.name.trim());
        if (created) openClass(created.id);
      }
    }
  };

  const saveStreamFromModal = async (draft: { name: string; description: string }) => {
    if (!draft.name.trim() || !selClass) return;
    const editing = streamModal?.editing ?? null;
    const next = await run(
      () =>
        editing
          ? updateStreamApi({
              id: editing.id,
              classId: selClass.id,
              name: draft.name.trim(),
              description: draft.description.trim() || undefined,
            })
          : saveStreamApi({
              id: uid(),
              classId: selClass.id,
              name: draft.name.trim(),
              description: draft.description.trim() || undefined,
            }),
      editing ? "Stream updated." : "Stream created.",
    );
    if (next) onSaved(next);
  };

  const saveSubjectFromModal = async (draft: { name: string; description: string; streamId?: string }) => {
    if (!draft.name.trim() || !selClass) return;
    const editing = subjectModal?.editing ?? null;
    const next = await run(
      () =>
        editing
          ? updateSubjectApi({
              id: editing.id,
              classId: selClass.id,
              streamId: draft.streamId || editing.streamId,
              name: draft.name.trim(),
              description: draft.description.trim() || undefined,
            })
          : saveSubjectApi({
              id: uid(),
              classId: selClass.id,
              streamId: draft.streamId,
              name: draft.name.trim(),
              description: draft.description.trim() || undefined,
            }),
      editing ? "Subject updated." : "Subject added.",
    );
    if (next) {
      onSaved(next);
      setSubjectModal(null);
    }
  };

  const saveChapterFromModal = async (
    draft: { subjectId: string; newSubject: string; name: string; description: string },
  ) => {
    if (!draft.name.trim() || !selClass) return;
    const editing = chapterModal?.editing ?? null;

    let subjectId = draft.subjectId;
    if (!subjectId) {
      const tempId = uid();
      const res = await run(
        () =>
          saveSubjectApi({
            id: tempId,
            classId: selClass.id,
            name: draft.newSubject.trim() || "General",
            description: "",
          }),
        "Subject created.",
      );
      if (!res) return;
      onSaved(res);
      subjectId = res.subjects.find((s) => s.id === tempId)?.id ?? "";
      if (!subjectId) return;
    }

    const next = await run(
      () =>
        editing
          ? updateChapterApi({
              id: editing.id,
              subjectId,
              name: draft.name.trim(),
              description: draft.description.trim() || undefined,
            })
          : saveChapterApi({
              id: uid(),
              subjectId,
              name: draft.name.trim(),
              description: draft.description.trim() || undefined,
            }),
      editing ? "Chapter updated." : "Chapter added.",
    );
    if (next) {
      onSaved(next);
      setChapterModal(null);
      if (!editing) {
        const created = next.chapters.findLast((c) => c.name === draft.name.trim());
        if (created) {
          router.push(`/admin/${selClass.id}/${created.subjectId}/${created.id}`);
        }
      }
    }
  };

  const performDelete = async () => {
    if (!deleteTarget) return;
    const t = deleteTarget;
    const next = await run(
      () =>
        t.kind === "class"
          ? deleteClassApi(t.id)
          : t.kind === "stream"
            ? deleteStreamApi(t.id)
            : t.kind === "subject"
              ? deleteSubjectApi(t.id)
              : deleteChapterApi(t.id),
      `${t.kind === "class" ? "Class" : t.kind === "stream" ? "Stream" : t.kind === "subject" ? "Subject" : "Chapter"} deleted.`,
    );
    if (next) {
      onSaved(next);
      setDeleteTarget(null);
      if (t.kind === "class" && t.id === selClassId) router.push("/admin");
      else if (t.kind === "subject" && t.id === selSubjectId) {
        router.push(`/admin/${selClassId}`);
      } else if (t.kind === "chapter" && t.id === selChapterId) {
        router.push(`/admin/${selClassId}/${selSubjectId}`);
      }
    }
  };

  const clearAll = async () => {
    const next = await run(() => resetContentApi(), "Everything cleared.");
    if (next) {
      onSaved(next);
      setConfirmClear(false);
      router.push("/admin");
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredClasses = useMemo(
    () =>
      content.classes.filter((c) =>
        c.name.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [content.classes, search],
  );

  const publishedNotes = content.notes.filter((n) => n.published !== false).length;
  const draftedNotes = content.notes.length - publishedNotes;

  const pageTitle = viewChapter
    ? selChapter.name
    : viewSubject
      ? selSubject.name
      : viewClass
        ? selClass.name
        : "Overview";

  const classSubjects = selClass
    ? content.subjects.filter((s) => s.classId === selClass.id)
    : [];

  return (
    <div className="flex min-h-dvh bg-[#f5f5f5] dark:bg-background">
      <Sidebar
        content={content}
        activeClassId={selClassId}
        onOverview={openOverview}
        onSelectClass={openClass}
        onNewClass={() => setClassModal({ editing: null })}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={pageTitle}
          search={search}
          onSearchChange={setSearch}
          content={content}
          activeClassId={selClassId}
          onPick={openClass}
          onOverview={openOverview}
          onNewClass={() => setClassModal({ editing: null })}
          onClearAll={() => setConfirmClear(true)}
          onExport={exportJson}
        />

        {notice && (
          <div className="fixed right-4 top-20 z-[80] w-full max-w-sm animate-in-fade">
            <NoticeBar notice={notice} />
          </div>
        )}

        <main className="w-full flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-8">
          {!selClass ? (
            <Overview
              content={content}
              classes={filteredClasses}
              search={search}
              stats={{ classes: content.classes.length, publishedNotes, draftedNotes, totals: content.notes.length }}
              onOpenClass={openClass}
              onNewClass={() => setClassModal({ editing: null })}
              onEditClass={(c) => setClassModal({ editing: c })}
              onDeleteClass={(c) => setDeleteTarget({ kind: "class", id: c.id, name: c.name })}
            />
          ) : viewChapter && selSubject ? (
            <ChapterEditor
              key={selChapter.id}
              content={content}
              chapter={selChapter}
              subject={selSubject}
              cls={selClass}
              busy={busy}
              run={run}
              onSaved={onSaved}
              onBack={back}
              onOpenSubject={() => openSubject(selSubject)}
              onOpenClass={() => openClass(selClass.id)}
              onEditChapter={() => setChapterModal({ editing: selChapter })}
              onDeleteChapter={() =>
                setDeleteTarget({ kind: "chapter", id: selChapter.id, name: selChapter.name })
              }
            />
          ) : viewSubject ? (
            <SubjectView
              key={selSubject.id}
              content={content}
              cls={selClass}
              subject={selSubject}
              onBack={back}
              onOpenClass={() => openClass(selClass.id)}
              onNewChapter={() => setChapterModal({ editing: null })}
              onOpenChapter={openChapter}
              onEditChapter={(ch) => setChapterModal({ editing: ch })}
              onEditSubject={(s) => setSubjectModal({ editing: s })}
              onDeleteSubject={(s) =>
                setDeleteTarget({ kind: "subject", id: s.id, name: s.name })
              }
              onDeleteChapter={(ch) =>
                setDeleteTarget({ kind: "chapter", id: ch.id, name: ch.name })
              }
            />
          ) : (
            <ClassView
              key={selClass.id}
              content={content}
              cls={selClass}
              subjects={classSubjects}
              streams={content.streams.filter((s) => s.classId === selClass.id)}
              onBack={back}
              onEditClass={(c) => setClassModal({ editing: c })}
              onDeleteClass={(c) => setDeleteTarget({ kind: "class", id: c.id, name: c.name })}
              onNewStream={() => setStreamModal({ editing: null })}
              onNewSubject={() => setSubjectModal({ editing: null })}
              onOpenSubject={openSubject}
              onEditSubject={(s) => setSubjectModal({ editing: s })}
              onDeleteSubject={(s) =>
                setDeleteTarget({ kind: "subject", id: s.id, name: s.name })
              }
              onEditStream={(st) => setStreamModal({ editing: st })}
              onDeleteStream={(st) =>
                setDeleteTarget({ kind: "stream", id: st.id, name: st.name })
              }
            />
          )}
        </main>
      </div>

      {classModal && (
        <ClassModal
          editing={classModal.editing}
          busy={busy}
          onCancel={() => setClassModal(null)}
          onSubmit={saveClassFromModal}
        />
      )}

      {subjectModal && selClass && (
        <SubjectModal
          key={subjectModal.editing?.id ?? "new-subject"}
          editing={subjectModal.editing}
          streams={content.streams.filter((s) => s.classId === selClass.id)}
          busy={busy}
          onCancel={() => setSubjectModal(null)}
          onSubmit={saveSubjectFromModal}
        />
      )}

      {streamModal && selClass && (
        <StreamModal
          key={streamModal.editing?.id ?? "new-stream"}
          editing={streamModal.editing}
          busy={busy}
          onCancel={() => setStreamModal(null)}
          onSubmit={saveStreamFromModal}
        />
      )}

      {chapterModal && selClass && (
        <ChapterModal
          key={chapterModal.editing?.id ?? "new-chapter"}
          defaultSubjectId={selSubjectId}
          subjects={classSubjects}
          editing={chapterModal.editing}
          busy={busy}
          onCancel={() => setChapterModal(null)}
          onSubmit={saveChapterFromModal}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title={`Delete “${deleteTarget.name}”?`}
          message={
            deleteTarget.kind === "class"
              ? "Everything inside this class — streams, subjects, chapters, notes and questions — will be permanently removed. This cannot be undone."
              : deleteTarget.kind === "stream"
                ? `The stream “${deleteTarget.name}” and all of its subjects, chapters, notes and questions will be permanently removed (subjects become unassigned). This cannot be undone.`
                : deleteTarget.kind === "subject"
                  ? `The subject “${deleteTarget.name}” and all of its chapters, notes and questions will be permanently removed. This cannot be undone.`
                  : `The chapter “${deleteTarget.name}” and everything inside it (notes, MCQs, important and model questions) will be permanently removed. This cannot be undone.`
          }
          confirmLabel={`Delete ${deleteTarget.kind}`}
          busy={busy}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={performDelete}
        />
      )}

      {confirmClear && (
        <ConfirmDialog
          title="Clear all content?"
          message="All classes, subjects, chapters, notes and questions will be deleted. The site will be empty until you add new content."
          confirmLabel="Clear everything"
          busy={busy}
          onCancel={() => setConfirmClear(false)}
          onConfirm={clearAll}
        />
      )}
    </div>
  );
}

// ---------------- Sidebar ----------------
function Sidebar({
  content,
  activeClassId,
  onOverview,
  onSelectClass,
  onNewClass,
}: {
  content: Content;
  activeClassId: string;
  onOverview: () => void;
  onSelectClass: (id: string) => void;
  onNewClass: () => void;
}) {
  return (
    <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col bg-[#1e1b4b] lg:flex">
      {/* Logo */}
      <div className="flex h-20 items-center gap-3 px-6">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
          <GraduationCap className="h-6 w-6 text-white" />
        </span>
        <div>
          <p className="text-base font-bold tracking-tight text-white">NebNotes</p>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-white/50">
            Admin Panel
          </p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-4">
        {/* Dashboard button */}
        <button
          type="button"
          onClick={onOverview}
          className={cn(
            "mb-4 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all",
            !activeClassId
              ? "bg-white/15 text-white shadow-lg shadow-black/10"
              : "text-white/60 hover:bg-white/8 hover:text-white",
          )}
        >
          <LayoutDashboard className="h-5 w-5" />
          Dashboard
        </button>

        {/* Navigation items */}
        <div className="mb-2 px-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            Navigation
          </p>
        </div>

        <button
          type="button"
          onClick={onOverview}
          className={cn(
            "mb-1 flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all",
            !activeClassId
              ? "bg-primary text-primary-foreground"
              : "text-white/60 hover:bg-white/8 hover:text-white",
          )}
        >
          <LayoutDashboard className="h-4 w-4" />
          Overview
        </button>

        {/* Classes section */}
        <div className="mt-5 mb-2 flex items-center justify-between px-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            Classes
          </p>
          <button
            type="button"
            onClick={onNewClass}
            aria-label="New class"
            className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/70 transition-colors hover:bg-white/20 hover:text-white"
          >
            <Plus className="h-3 w-3" />
            New
          </button>
        </div>

        <div className="space-y-0.5">
          {content.classes.length === 0 && (
            <p className="px-3 py-2 text-xs text-white/40">No classes yet.</p>
          )}
          {content.classes.map((c) => {
            const stats = classStats(content, c.id);
            const active = activeClassId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectClass(c.id)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-xl px-4 py-2.5 text-left transition-all",
                  active
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "text-white/60 hover:bg-white/8 hover:text-white",
                )}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white/70">
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate text-[13px]", active ? "font-semibold" : "font-medium")}>
                    {c.name}
                  </span>
                  <span className="block truncate text-[10px] text-white/40">
                    {stats.subjects} subjects · {stats.chapters} chapters
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* User section */}
      <div className="border-t border-white/10 px-4 py-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {ADMIN_NAME[0]}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-sm font-semibold text-white">{ADMIN_NAME}</span>
            <span className="block truncate text-[10px] text-white/40">Administrator</span>
          </span>
          <button type="button" className="rounded-lg p-1.5 text-white/40 transition-colors hover:bg-white/10 hover:text-white">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}

// ---------------- Topbar ----------------
function Topbar({
  title,
  search,
  onSearchChange,
  content,
  activeClassId,
  onPick,
  onOverview,
  onNewClass,
  onClearAll,
  onExport,
}: {
  title: string;
  search: string;
  onSearchChange: (v: string) => void;
  content: Content;
  activeClassId: string;
  onPick: (id: string) => void;
  onOverview: () => void;
  onNewClass: () => void;
  onClearAll: () => void;
  onExport: () => void;
}) {
  const [menu, setMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center gap-4 border-b border-border bg-white px-4 sm:px-8 dark:bg-background">
      {/* Mobile nav */}
      <div className="lg:hidden">
        <select
          aria-label="Navigate"
          value={activeClassId}
          onChange={(e) => {
            if (e.target.value) onPick(e.target.value);
            else onOverview();
          }}
          className="h-10 rounded-xl border border-border bg-background px-3 text-sm font-medium"
        >
          <option value="">Dashboard</option>
          {content.classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Welcome message */}
      <div className="hidden lg:block">
        <p className="text-sm font-semibold text-foreground">Welcome to NebNotes</p>
      </div>

      {/* Search bar */}
      <div className="relative ml-auto max-w-md flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search classes…"
          className="h-11 w-full rounded-xl border-border bg-[#f5f5f5] pl-10 text-sm font-medium placeholder:text-muted-foreground dark:bg-card"
        />
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2">
        <Button
          size="sm"
          className="hidden h-10 rounded-xl px-4 font-semibold sm:inline-flex"
          onClick={onNewClass}
        >
          <Plus className="h-4 w-4" /> New Class
        </Button>
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f5f5] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground dark:bg-card"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </button>
        <ThemeToggle />

        {/* User avatar */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenu((v) => !v)}
            aria-label="Account menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5f5f5] text-sm font-bold transition-colors hover:bg-muted dark:bg-card"
          >
            {ADMIN_NAME[0]}
          </button>
          {menu && (
            <>
              <button
                type="button"
                aria-label="Close menu"
                className="fixed inset-0 z-40 cursor-default"
                onClick={() => setMenu(false)}
              />
              <div className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-xl border bg-white py-1 shadow-2xl dark:bg-card">
                <div className="border-b px-4 py-3">
                  <p className="text-sm font-semibold">{ADMIN_NAME}</p>
                  <p className="text-xs text-muted-foreground">Content Admin</p>
                </div>
                <Link
                  href="/"
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
                >
                  <ExternalLink className="h-4 w-4" /> View site
                </Link>
                <button
                  type="button"
                  onClick={() => { setMenu(false); onExport(); }}
                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
                >
                  <Download className="h-4 w-4" /> Export JSON
                </button>
                <button
                  type="button"
                  onClick={() => { setMenu(false); onClearAll(); }}
                  className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-destructive transition-colors hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" /> Clear all content
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await logoutAction();
                    window.location.reload();
                  }}
                  className="flex w-full items-center gap-2.5 border-t px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

// ---------------- Breadcrumbs ----------------
function Breadcrumbs({
  cls,
  subject,
  chapter,
  onOverview,
  onOpenClass,
  onOpenSubject,
}: {
  cls: ClassRoom | null;
  subject: Subject | null;
  chapter: Chapter | null;
  onOverview: () => void;
  onOpenClass?: (id: string) => void;
  onOpenSubject?: (s: Subject) => void;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm">
      <button
        type="button"
        onClick={onOverview}
        className="font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        Home
      </button>
      {cls && (
        <>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
          {subject && onOpenClass ? (
            <button
              type="button"
              onClick={() => onOpenClass(cls.id)}
              className="font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {cls.name}
            </button>
          ) : (
            <span className="font-medium text-foreground">{cls.name}</span>
          )}
        </>
      )}
      {subject && (
        <>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
          {chapter && onOpenSubject ? (
            <button
              type="button"
              onClick={() => onOpenSubject(subject)}
              className="font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {subject.name}
            </button>
          ) : (
            <span className="font-medium text-foreground">{subject.name}</span>
          )}
        </>
      )}
      {chapter && (
        <>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="font-medium text-foreground">{chapter.name}</span>
        </>
      )}
    </nav>
  );
}

function PageHeader({
  icon,
  title,
  badge,
  meta,
  actions,
  onBack,
  backLabel,
}: {
  icon: React.ReactNode;
  title: string;
  badge?: React.ReactNode;
  meta: React.ReactNode;
  actions?: React.ReactNode;
  onBack?: () => void;
  backLabel?: string;
}) {
  return (
    <div className="animate-in-fade space-y-3">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          {backLabel ?? "Back"}
        </button>
      )}
      <header className="rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8 dark:bg-card">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              {icon}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
                {badge}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-xs text-muted-foreground">{meta}</div>
            </div>
          </div>
          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </div>
      </header>
    </div>
  );
}

// ---------------- Overview ----------------
function Overview({
  content,
  classes,
  search,
  stats,
  onOpenClass,
  onNewClass,
  onEditClass,
  onDeleteClass,
}: {
  content: Content;
  classes: ClassRoom[];
  search: string;
  stats: { classes: number; publishedNotes: number; draftedNotes: number; totals: number };
  onOpenClass: (id: string) => void;
  onNewClass: () => void;
  onEditClass: (c: ClassRoom) => void;
  onDeleteClass: (c: ClassRoom) => void;
}) {
  const cards = [
    { label: "Total Classes", value: stats.classes, icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "Total Notes", value: stats.totals, icon: <FileText className="h-4 w-4" /> },
    { label: "Published", value: stats.publishedNotes, icon: <CheckCircle2 className="h-4 w-4" /> },
    { label: "Drafts", value: stats.draftedNotes, icon: <PenSquare className="h-4 w-4" /> },
  ];

  return (
    <div className="space-y-8">
      <div className="animate-in-fade">
        <div className="rounded-2xl bg-[#1e1b4b] p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {greeting()}, {ADMIN_NAME}
              </h1>
              <p className="mt-2 text-sm text-white/70">
                Everything you save here is published to the site instantly.
              </p>
            </div>
            <Button size="lg" className="bg-white text-[#1e1b4b] shadow-lg hover:bg-white/90" onClick={onNewClass}>
              <Plus className="h-4 w-4" /> New Class
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5 xl:grid-cols-4">
        {cards.map((card, i) => {
          const colors = [
            { border: "border-l-primary", bg: "bg-primary/10", text: "text-primary" },
            { border: "border-l-[#f59e0b]", bg: "bg-[#f59e0b]/10", text: "text-[#f59e0b]" },
            { border: "border-l-[#06b6d4]", bg: "bg-[#06b6d4]/10", text: "text-[#06b6d4]" },
            { border: "border-l-[#22c55e]", bg: "bg-[#22c55e]/10", text: "text-[#22c55e]" },
          ];
          const c = colors[i % colors.length];
          return (
            <div key={card.label} className={`rounded-xl border border-l-4 ${c.border} bg-white p-6 shadow-sm dark:bg-card`}>
              <div className="flex items-center gap-4">
                <span className={`flex h-14 w-14 items-center justify-center rounded-xl ${c.bg} ${c.text}`}>
                  {card.icon}
                </span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                  <p className="mt-1 text-3xl font-bold tracking-tight text-foreground">{card.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground">
            Classes
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
              {stats.classes}
            </span>
          </h2>
          {stats.classes === 0 && (
            <Button variant="outline" size="sm" onClick={onNewClass}>
              <Plus className="h-3.5 w-3.5" /> New Class
            </Button>
          )}
        </div>

        {stats.classes === 0 ? (
          <EmptyState
            icon={<GraduationCap className="h-10 w-10" />}
            title="No classes yet"
            description="Create your first class — it appears on the website right away."
            actionLabel="New Class"
            onAction={onNewClass}
          />
        ) : classes.length === 0 ? (
          <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
            No classes match “{search}”.
          </p>
        ) : (
          <DataTable
            columns={[
              { key: "class", label: "Class", className: "md:col-span-5", headClassName: "md:col-span-5" },
              { key: "subjects", label: "Subj", className: "md:col-span-1 md:text-center", headClassName: "md:col-span-1 md:text-center" },
              { key: "chapters", label: "Chaps", className: "md:col-span-1 md:text-center", headClassName: "md:col-span-1 md:text-center" },
              { key: "notes", label: "Notes", className: "md:col-span-1 md:text-center", headClassName: "md:col-span-1 md:text-center" },
              { key: "questions", label: "Ques", className: "md:col-span-1 md:text-center", headClassName: "md:col-span-1 md:text-center" },
              { key: "updated", label: "Updated", className: "md:col-span-2 md:text-right", headClassName: "md:col-span-2 md:text-right" },
              { key: "menu", label: "", className: "md:col-span-1 md:flex md:justify-end", headClassName: "md:col-span-1" },
            ]}
          >
            {classes.map((c) => {
              const st = classStats(content, c.id);
              const live = st.published > 0 || st.questions > 0;
              return (
                <DataRow
                  key={c.id}
                  onClick={() => onOpenClass(c.id)}
                  icon={<GraduationCap className="h-5 w-5" />}
                  title={c.name}
                  badge={<LiveBadge live={live} drafts={st.drafts} />}
                  description={c.description || "No description"}
                  mobileStats={
                    <>
                      <span>{st.subjects} subjects</span>
                      <span>{st.chapters} chapters</span>
                      <span>{st.notes} notes</span>
                      <span>{st.questions} questions</span>
                      {st.updated > 0 && <span>Updated {timeAgo(st.updated)}</span>}
                    </>
                  }
                >
                  <div className="hidden text-sm tabular-nums text-muted-foreground md:col-span-1 md:text-center">
                    {st.subjects}
                  </div>
                  <div className="hidden text-sm tabular-nums text-muted-foreground md:col-span-1 md:text-center">
                    {st.chapters}
                  </div>
                  <div className="hidden text-sm tabular-nums text-muted-foreground md:col-span-1 md:text-center">
                    {st.notes}
                  </div>
                  <div className="hidden text-sm tabular-nums text-muted-foreground md:col-span-1 md:text-center">
                    {st.questions}
                  </div>
                  <div className="hidden whitespace-nowrap text-xs text-muted-foreground md:col-span-2 md:text-right">
                    {st.updated > 0 ? timeAgo(st.updated) : "—"}
                  </div>
                  <div className="flex items-center justify-end md:col-span-1">
                    <Dropdown label={`Actions for ${c.name}`}>
                      {(close) => (
                        <>
                          <DropdownItem icon={<Eye className="h-4 w-4" />} label="View" onClick={(e) => { e.stopPropagation(); close(); onOpenClass(c.id); }} />
                          <DropdownItem icon={<Pencil className="h-4 w-4" />} label="Edit" onClick={(e) => { e.stopPropagation(); close(); onEditClass(c); }} />
                          <div className="my-1 border-t" />
                          <DropdownItem icon={<Trash2 className="h-4 w-4" />} label="Delete" danger onClick={(e) => { e.stopPropagation(); close(); onDeleteClass(c); }} />
                        </>
                      )}
                    </Dropdown>
                  </div>
                </DataRow>
              );
            })}
          </DataTable>
        )}
      </section>
    </div>
  );
}

function LiveBadge({ live, drafts }: { live: boolean; drafts: number }) {
  if (live) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22c55e]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#22c55e]">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22c55e] opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
        </span>
        Live
      </span>
    );
  }
  return <span className="inline-flex items-center rounded-full bg-[#f59e0b]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#f59e0b]">{drafts > 0 ? `${drafts} draft${drafts > 1 ? "s" : ""}` : "Draft"}</span>;
}

// ---------------- Data table primitives ----------------
type Column = { key: string; label: string; className?: string; headClassName?: string };

function DataTable({ columns, children }: { columns: Column[]; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white shadow-sm dark:bg-card">
      <div className="hidden grid-cols-2 items-center gap-3 border-b border-border bg-[#f9f9f9] px-6 py-4 md:grid md:grid-cols-12 dark:bg-card">
        {columns.map((c) => (
          <div
            key={c.key}
            className={cn(
              "text-[11px] font-bold uppercase tracking-wider text-muted-foreground",
              c.headClassName,
            )}
          >
            {c.label}
          </div>
        ))}
      </div>
      <div className="divide-y divide-border">{children}</div>
    </div>
  );
}

function DataRow({
  children,
  icon,
  title,
  badge,
  description,
  mobileStats,
  onClick,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  title: string;
  badge?: React.ReactNode;
  description?: string;
  mobileStats?: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <div className="grid grid-cols-2 items-center gap-3 px-6 py-4 transition-colors hover:bg-[#f9f9f9] md:grid-cols-12 dark:hover:bg-card">
      <button
        type="button"
        onClick={onClick}
        className="flex min-w-0 items-center gap-3 text-left md:col-span-5"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-base font-bold">{title}</span>
            {badge}
          </span>
          {description && (
            <span className="mt-0.5 block truncate text-sm text-muted-foreground">{description}</span>
          )}
          {mobileStats && (
            <span className="mt-1 flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground md:hidden">
              {mobileStats}
            </span>
          )}
        </span>
      </button>
      {children}
    </div>
  );
}

function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-[#f9f9f9] py-20 text-center dark:bg-card">
      <span className="text-primary/40">{icon}</span>
      <h2 className="mt-4 text-lg font-bold">{title}</h2>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>
      <Button size="sm" className="mt-5" onClick={onAction}>
        <Plus className="h-3.5 w-3.5" /> {actionLabel}
      </Button>
    </div>
  );
}

// ---------------- Class detail (subjects table) ----------------
function ClassView({
  content,
  cls,
  subjects,
  streams,
  onBack,
  onEditClass,
  onDeleteClass,
  onNewStream,
  onNewSubject,
  onOpenSubject,
  onEditSubject,
  onDeleteSubject,
  onEditStream,
  onDeleteStream,
}: {
  content: Content;
  cls: ClassRoom;
  subjects: Subject[];
  streams: Stream[];
  onBack: () => void;
  onEditClass: (c: ClassRoom) => void;
  onDeleteClass: (c: ClassRoom) => void;
  onNewStream: () => void;
  onNewSubject: () => void;
  onOpenSubject: (s: Subject) => void;
  onEditSubject: (s: Subject) => void;
  onDeleteSubject: (s: Subject) => void;
  onEditStream: (s: Stream) => void;
  onDeleteStream: (s: Stream) => void;
}) {
  const stats = classStats(content, cls.id);
  const live = stats.published > 0 || stats.questions > 0;
  const streamName = (streamId?: string) =>
    streams.find((s) => s.id === streamId)?.name ?? "—";

  return (
    <div className="space-y-6">
      <Breadcrumbs cls={cls} subject={null} chapter={null} onOverview={onBack} />

      <PageHeader
        icon={<GraduationCap className="h-6 w-6" />}
        title={cls.name}
        badge={<LiveBadge live={live} drafts={stats.drafts} />}
        meta={
          <>
            <Badge variant="secondary">{streams.length} streams</Badge>
            <Badge variant="secondary">{stats.subjects} subjects</Badge>
            <Badge variant="secondary">{stats.chapters} chapters</Badge>
            <Badge variant="secondary">{stats.notes} notes</Badge>
            <Badge variant="secondary">{stats.questions} questions</Badge>
            {stats.updated > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                Updated {timeAgo(stats.updated)}
              </span>
            )}
          </>
        }
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => onEditClass(cls)}>
              <Pencil className="h-3.5 w-3.5" /> Edit class
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Delete class"
              className="text-destructive hover:text-destructive"
              onClick={() => onDeleteClass(cls)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </>
        }
      />

      {/* Streams */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground">
            <Layers className="h-4 w-4" />
            Streams
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
              {streams.length}
            </span>
          </h2>
          <Button size="sm" onClick={onNewStream}>
            <Plus className="h-3.5 w-3.5" /> New Stream
          </Button>
        </div>

        {streams.length === 0 ? (
          <EmptyState
            icon={<Layers className="h-10 w-10" />}
            title="No streams yet"
            description="Add streams like Science, Commerce or Management to organize subjects."
            actionLabel="New Stream"
            onAction={onNewStream}
          />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {streams.map((st) => {
              const count = subjects.filter((s) => s.streamId === st.id).length;
              return (
                <div
                  key={st.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-border bg-[#f9f9f9] p-4 transition-all hover:shadow-sm dark:bg-card"
                >
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 font-semibold text-foreground">
                      <Layers className="h-4 w-4 text-primary" />
                      <span className="truncate">{st.name}</span>
                    </p>
                    {st.description && (
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">{st.description}</p>
                    )}
                    <p className="mt-1.5 text-xs text-muted-foreground">{count} subject{count === 1 ? "" : "s"}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Edit stream" onClick={() => onEditStream(st)}>
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" aria-label="Delete stream" onClick={() => onDeleteStream(st)}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground">
            Subjects
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
              {subjects.length}
            </span>
          </h2>
          <Button size="sm" onClick={onNewSubject}>
            <Plus className="h-3.5 w-3.5" /> New Subject
          </Button>
        </div>

        {subjects.length === 0 ? (
          <EmptyState
            icon={<BookOpen className="h-10 w-10" />}
            title="No subjects yet"
            description="Add subjects like Physics, Chemistry or English — chapters and notes live inside them."
            actionLabel="New Subject"
            onAction={onNewSubject}
          />
        ) : (
          <DataTable
            columns={[
              { key: "subject", label: "Subject", className: "md:col-span-4", headClassName: "md:col-span-4" },
              { key: "stream", label: "Stream", className: "md:col-span-2", headClassName: "md:col-span-2" },
              { key: "chapters", label: "Chaps", className: "md:col-span-1 md:text-center", headClassName: "md:col-span-1 md:text-center" },
              { key: "notes", label: "Notes", className: "md:col-span-1 md:text-center", headClassName: "md:col-span-1 md:text-center" },
              { key: "questions", label: "Ques", className: "md:col-span-1 md:text-center", headClassName: "md:col-span-1 md:text-center" },
              { key: "updated", label: "Updated", className: "md:col-span-2 md:text-right", headClassName: "md:col-span-2 md:text-right" },
              { key: "menu", label: "", className: "md:col-span-1 md:flex md:justify-end", headClassName: "md:col-span-1" },
            ]}
          >
            {subjects.map((s) => {
              const st = subjectStats(content, s.id);
              return (
                <DataRow
                  key={s.id}
                  onClick={() => onOpenSubject(s)}
                  icon={<BookOpen className="h-5 w-5" />}
                  title={s.name}
                  badge={st.drafts > 0 ? <Badge variant="warning">{st.drafts} draft{st.drafts > 1 ? "s" : ""}</Badge> : <Badge variant="success">{st.notes} note{st.notes === 1 ? "" : "s"}</Badge>}
                  description={s.description || "No description"}
                  mobileStats={
                    <>
                      <span>{streamName(s.streamId)}</span>
                      <span>{st.chapters} chapters</span>
                      <span>{st.notes} notes</span>
                      <span>{st.questions} questions</span>
                      {st.updated > 0 && <span>Updated {timeAgo(st.updated)}</span>}
                    </>
                  }
                >
                  <div className="hidden truncate text-sm text-muted-foreground md:col-span-2">
                    {streamName(s.streamId)}
                  </div>
                  <div className="hidden text-sm tabular-nums text-muted-foreground md:col-span-1 md:text-center">
                    {st.chapters}
                  </div>
                  <div className="hidden text-sm tabular-nums text-muted-foreground md:col-span-1 md:text-center">
                    {st.notes}
                  </div>
                  <div className="hidden text-sm tabular-nums text-muted-foreground md:col-span-1 md:text-center">
                    {st.questions}
                  </div>
                  <div className="hidden whitespace-nowrap text-xs text-muted-foreground md:col-span-2 md:text-right">
                    {st.updated > 0 ? timeAgo(st.updated) : "—"}
                  </div>
                  <div className="flex items-center justify-end md:col-span-1">
                    <Dropdown label={`Actions for ${s.name}`}>
                      {(close) => (
                        <>
                          <DropdownItem icon={<Eye className="h-4 w-4" />} label="View" onClick={(e) => { e.stopPropagation(); close(); onOpenSubject(s); }} />
                          <DropdownItem icon={<Pencil className="h-4 w-4" />} label="Edit" onClick={(e) => { e.stopPropagation(); close(); onEditSubject(s); }} />
                          <div className="my-1 border-t" />
                          <DropdownItem icon={<Trash2 className="h-4 w-4" />} label="Delete" danger onClick={(e) => { e.stopPropagation(); close(); onDeleteSubject(s); }} />
                        </>
                      )}
                    </Dropdown>
                  </div>
                </DataRow>
              );
            })}
          </DataTable>
        )}
      </section>
    </div>
  );
}

// ---------------- Subject detail (chapters list) ----------------
function SubjectView({
  content,
  cls,
  subject,
  onBack,
  onOpenClass,
  onNewChapter,
  onOpenChapter,
  onEditChapter,
  onEditSubject,
  onDeleteSubject,
  onDeleteChapter,
}: {
  content: Content;
  cls: ClassRoom;
  subject: Subject;
  onBack: () => void;
  onOpenClass: (id: string) => void;
  onNewChapter: () => void;
  onOpenChapter: (ch: Chapter) => void;
  onEditChapter: (ch: Chapter) => void;
  onEditSubject: (s: Subject) => void;
  onDeleteSubject: (s: Subject) => void;
  onDeleteChapter: (ch: Chapter) => void;
}) {
  const st = subjectStats(content, subject.id);
  const chapters = content.chapters.filter((c) => c.subjectId === subject.id);
  const live = st.published > 0 || st.questions > 0;

  return (
    <div className="space-y-6">
      <Breadcrumbs cls={cls} subject={subject} chapter={null} onOverview={onBack} onOpenClass={onOpenClass} onOpenSubject={onEditSubject} />

      <PageHeader
        icon={<BookOpen className="h-6 w-6" />}
        title={subject.name}
        badge={<LiveBadge live={live} drafts={st.drafts} />}
        meta={
          <>
            {subject.description && <span className="max-w-lg truncate">{subject.description}</span>}
            <Badge variant="secondary">{st.chapters} chapters</Badge>
            <Badge variant="secondary">{st.notes} notes</Badge>
            <Badge variant="secondary">{st.questions} questions</Badge>
            {st.updated > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                Updated {timeAgo(st.updated)}
              </span>
            )}
          </>
        }
        actions={
          <>
            <Button variant="outline" size="sm" onClick={() => onEditSubject(subject)}>
              <Pencil className="h-3.5 w-3.5" /> Edit subject
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Delete subject"
              className="text-destructive hover:text-destructive"
              onClick={() => onDeleteSubject(subject)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground">
            Chapters
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
              {chapters.length}
            </span>
          </h2>
          <Button size="sm" onClick={onNewChapter}>
            <Plus className="h-3.5 w-3.5" /> New Chapter
          </Button>
        </div>

        {chapters.length === 0 ? (
          <EmptyState
            icon={<Layers className="h-10 w-10" />}
            title="No chapters yet"
            description="Chapters group the notes, MCQs and questions for this subject."
            actionLabel="New Chapter"
            onAction={onNewChapter}
          />
        ) : (
          <div className="space-y-2">
            {chapters.map((ch) => {
              const cs = chapterStats(content, ch.id);
              return (
                <div
                  key={ch.id}
                  className="group flex items-center gap-3 rounded-xl border border-border bg-white px-5 py-3.5 transition-all hover:border-primary/30 hover:shadow-sm dark:bg-card"
                >
                  <button
                    type="button"
                    onClick={() => onOpenChapter(ch)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                      <Layers className="h-5 w-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-semibold">{ch.name}</span>
                        {cs.drafts > 0 && <Badge variant="warning">{cs.drafts} draft{cs.drafts > 1 ? "s" : ""}</Badge>}
                      </span>
                      {ch.description && (
                        <span className="mt-0.5 block truncate text-sm text-muted-foreground">{ch.description}</span>
                      )}
                      <span className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
                        <span>{cs.notes} notes</span>
                        <span>{cs.mcqs} MCQs</span>
                        <span>{cs.important} important</span>
                        <span>{cs.model} model</span>
                        {cs.updated > 0 && <span>· Updated {timeAgo(cs.updated)}</span>}
                      </span>
                    </span>
                  </button>

                  <div className="flex shrink-0 items-center gap-1">
                    <Dropdown label={`Actions for ${ch.name}`}>
                      {(close) => (
                        <>
                          <DropdownItem icon={<Eye className="h-4 w-4" />} label="Open" onClick={() => { close(); onOpenChapter(ch); }} />
                          <DropdownItem icon={<Pencil className="h-4 w-4" />} label="Edit" onClick={() => { close(); onEditChapter(ch); }} />
                          <div className="my-1 border-t" />
                          <DropdownItem icon={<Trash2 className="h-4 w-4" />} label="Delete" danger onClick={() => { close(); onDeleteChapter(ch); }} />
                        </>
                      )}
                    </Dropdown>
                    <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

// ---------------- Chapter editor (4 tabs) ----------------
function ChapterEditor({
  content,
  chapter,
  subject,
  cls,
  busy,
  run,
  onSaved,
  onBack,
  onOpenSubject,
  onOpenClass,
  onEditChapter,
  onDeleteChapter,
}: {
  content: Content;
  chapter: Chapter;
  subject: Subject;
  cls: ClassRoom;
  busy: boolean;
  run: ReturnType<typeof useAdminMutate>["run"];
  onSaved: (c: Content) => void;
  onBack: () => void;
  onOpenSubject: (s: Subject) => void;
  onOpenClass: (id: string) => void;
  onEditChapter: () => void;
  onDeleteChapter: () => void;
}) {
  const cs = chapterStats(content, chapter.id);
  const live = cs.published > 0 || cs.questions > 0;

  return (
    <div className="space-y-6">
      <Breadcrumbs cls={cls} subject={subject} chapter={chapter} onOverview={onBack} onOpenClass={onOpenClass} onOpenSubject={onOpenSubject} />

      <PageHeader
        icon={<Layers className="h-6 w-6" />}
        title={chapter.name}
        badge={<LiveBadge live={live} drafts={cs.drafts} />}
        meta={
          <>
            <Badge variant="secondary">{subject.name}</Badge>
            {chapter.description && <span className="max-w-lg truncate">{chapter.description}</span>}
            <Badge variant="secondary">{cs.notes} notes</Badge>
            <Badge variant="secondary">{cs.mcqs} MCQs</Badge>
            <Badge variant="secondary">{cs.important} important</Badge>
            <Badge variant="secondary">{cs.model} model</Badge>
            {cs.updated > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
                Updated {timeAgo(cs.updated)}
              </span>
            )}
          </>
        }
        actions={
          <>
            <Button variant="outline" size="sm" onClick={onEditChapter}>
              <Pencil className="h-3.5 w-3.5" /> Edit chapter
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Delete chapter"
              className="text-destructive hover:text-destructive"
              onClick={onDeleteChapter}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </>
        }
      />

      <AdminContent
        content={content}
        chapter={chapter}
        classId={cls.id}
        subjectId={subject.id}
        busy={busy}
        run={run}
        onSaved={onSaved}
      />
    </div>
  );
}

// ---------------- Class modal ----------------
function ClassModal({
  editing,
  busy,
  onCancel,
  onSubmit,
}: {
  editing: ClassRoom | null;
  busy: boolean;
  onCancel: () => void;
  onSubmit: (draft: { name: string; description: string }) => void;
}) {
  const [draft, setDraft] = useState({ name: editing?.name ?? "", description: editing?.description ?? "" });

  return (
    <Modal
      title={editing ? "Edit class" : "New class"}
      onClose={onCancel}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
          <Button size="default" disabled={!draft.name.trim() || busy} onClick={() => onSubmit(draft)}>
            {editing ? "Save changes" : "Create class"}
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Class name">
          <Input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Grade 12"
            autoFocus
          />
        </Field>
        <Field label="Description (optional)">
          <Input
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            placeholder="e.g. Science stream · NEB"
          />
        </Field>
      </div>
    </Modal>
  );
}

// ---------------- Subject modal ----------------
function SubjectModal({
  editing,
  streams,
  busy,
  onCancel,
  onSubmit,
}: {
  editing: Subject | null;
  streams: Stream[];
  busy: boolean;
  onCancel: () => void;
  onSubmit: (draft: { name: string; description: string; streamId?: string }) => void;
}) {
  const [draft, setDraft] = useState({
    name: editing?.name ?? "",
    description: editing?.description ?? "",
    streamId: editing?.streamId ?? "",
  });

  return (
    <Modal
      title={editing ? "Edit subject" : "New subject"}
      onClose={onCancel}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
          <Button size="default" disabled={!draft.name.trim() || busy} onClick={() => onSubmit(draft)}>
            {editing ? "Save changes" : "Create subject"}
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Subject name">
          <Input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Physics"
            autoFocus
          />
        </Field>
        <Field label="Stream">
          <Select
            value={draft.streamId}
            onChange={(e) => setDraft({ ...draft, streamId: e.target.value })}
          >
            <option value="">No stream (General)</option>
            {streams.map((st) => (
              <option key={st.id} value={st.id}>{st.name}</option>
            ))}
          </Select>
        </Field>
        <Field label="Description (optional)">
          <Input
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            placeholder="e.g. Mechanics & waves"
          />
        </Field>
      </div>
    </Modal>
  );
}

// ---------------- Stream modal ----------------
function StreamModal({
  editing,
  busy,
  onCancel,
  onSubmit,
}: {
  editing: Stream | null;
  busy: boolean;
  onCancel: () => void;
  onSubmit: (draft: { name: string; description: string }) => void;
}) {
  const [draft, setDraft] = useState({ name: editing?.name ?? "", description: editing?.description ?? "" });

  return (
    <Modal
      title={editing ? "Edit stream" : "New stream"}
      onClose={onCancel}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
          <Button size="default" disabled={!draft.name.trim() || busy} onClick={() => onSubmit(draft)}>
            {editing ? "Save changes" : "Create stream"}
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Stream name">
          <Input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Science"
            autoFocus
          />
        </Field>
        <Field label="Description (optional)">
          <Input
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            placeholder="e.g. Physics, Chemistry, Biology, Mathematics"
          />
        </Field>
      </div>
    </Modal>
  );
}

// ---------------- Chapter modal ----------------
function ChapterModal({
  defaultSubjectId,
  subjects,
  editing,
  busy,
  onCancel,
  onSubmit,
}: {
  defaultSubjectId: string;
  subjects: Subject[];
  editing: Chapter | null;
  busy: boolean;
  onCancel: () => void;
  onSubmit: (draft: { subjectId: string; newSubject: string; name: string; description: string }) => void;
}) {
  const [draft, setDraft] = useState({
    name: editing?.name ?? "",
    description: editing?.description ?? "",
    subjectId: editing?.subjectId ?? defaultSubjectId ?? "",
    newSubject: "",
  });

  return (
    <Modal
      title={editing ? "Edit chapter" : "New chapter"}
      onClose={onCancel}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
          <Button size="default" disabled={!draft.name.trim() || busy} onClick={() => onSubmit(draft)}>
            {editing ? "Save changes" : "Create chapter"}
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <Field label="Chapter name">
          <Input
            value={draft.name}
            onChange={(e) => setDraft({ ...draft, name: e.target.value })}
            placeholder="Kinematics"
            autoFocus
          />
        </Field>
        <Field label="Subject">
          {subjects.length > 0 ? (
            <div className="space-y-2">
              <Select
                value={draft.subjectId}
                onChange={(e) => setDraft({ ...draft, subjectId: e.target.value, newSubject: "" })}
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </Select>
              <Input
                value={draft.newSubject}
                onChange={(e) => setDraft({ ...draft, newSubject: e.target.value, subjectId: e.target.value ? "" : draft.subjectId })}
                placeholder="…or type a NEW subject name"
              />
            </div>
          ) : (
            <Input value={draft.newSubject} onChange={(e) => setDraft({ ...draft, newSubject: e.target.value })} placeholder="Type a subject (e.g. Physics)" />
          )}
        </Field>
        <Field label="Description (optional)" hint="Shown under the chapter name on the site.">
          <Input
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            placeholder="e.g. Motion in one & two dimensions"
          />
        </Field>
      </div>
    </Modal>
  );
}

// ---------------- Confirm dialog ----------------
function ConfirmDialog({
  title,
  message,
  confirmLabel,
  busy,
  onCancel,
  onConfirm,
}: {
  title: string;
  message: string;
  confirmLabel: string;
  busy: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <Modal
      title={title}
      onClose={onCancel}
      footer={
        <>
          <Button variant="ghost" size="sm" onClick={onCancel}>Cancel</Button>
          <Button variant="destructive" size="sm" disabled={busy} onClick={onConfirm}>
            {busy ? "Deleting…" : confirmLabel}
          </Button>
        </>
      }
    >
      <p className="text-sm leading-6 text-muted-foreground">{message}</p>
    </Modal>
  );
}