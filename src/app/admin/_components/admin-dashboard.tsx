"use client";

import React, { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  GraduationCap, Plus, Pencil, Trash2, ChevronRight, ChevronUp, ChevronDown,
  Search, HelpCircle, FileText, BookOpen, Layers, Check,
  ListChecks, Star, ClipboardList, Upload, FolderOpen,
} from "lucide-react";
import { AdminShell } from "@/app/admin/_components/admin-shell";
import { useAdmin } from "@/app/admin/_components/admin-provider";
import { MarkdownEditor } from "@/app/admin/_components/markdown-editor";
import { useSnackbar } from "@/components/ui/snackbar";
import * as api from "@/lib/admin-api";
import type { Content, ClassRoom, Stream, Subject, Chapter, Note, Question } from "@/lib/types";
import {
  findClassBySlugOrId, findStreamBySlugOrId, findSubjectBySlugOrId, findChapterBySlugOrId,
} from "@/lib/seo";

const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Action failed");

/* ═══════════════════ Main Dashboard ═══════════════════ */

export default function AdminDashboard() {
  const params = useParams<{ segments?: string[] }>();
  const { data, apply, refresh } = useAdmin();
  const { show: toast, node: toastNode } = useSnackbar();
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirm, setConfirm] = useState<{ title: string; message: string; ok: string; action: () => void } | null>(null);

  const segments: string[] = params.segments ?? [];
  const [classSlug, streamSlug, subjectSlug, chapterSlug] = segments;

  const cls = classSlug ? findClassBySlugOrId(data.classes, classSlug) ?? null : null;
  const stream = streamSlug && cls ? findStreamBySlugOrId(data.streams.filter((s) => s.classId === cls.id), streamSlug) ?? null : null;
  const subject = subjectSlug && cls ? findSubjectBySlugOrId(data.subjects.filter((s) => s.classId === cls.id), subjectSlug) ?? null : null;
  const chapter = chapterSlug && subject ? findChapterBySlugOrId(data.chapters.filter((c) => c.subjectId === subject.id), chapterSlug) ?? null : null;

  const streams = cls ? data.streams.filter((s) => s.classId === cls.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt) : [];
  const subjects = cls ? data.subjects.filter((s) => s.classId === cls.id && (!stream || s.streamId === stream.id)).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt) : [];
  const chapters = subject ? data.chapters.filter((c) => c.subjectId === subject.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt) : [];
  const notes = chapter ? data.notes.filter((n) => n.chapterId === chapter.id).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt) : [];
  const mcqs = chapter ? data.questions.filter((q) => q.chapterId === chapter.id && q.kind === "mcq").sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt) : [];
  const important = chapter ? data.questions.filter((q) => q.chapterId === chapter.id && q.kind === "important").sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt) : [];
  const model = chapter ? data.questions.filter((q) => q.chapterId === chapter.id && (q.kind === "model" || q.kind === "past")).sort((a, b) => (a.position ?? 0) - (b.position ?? 0) || a.createdAt - b.createdAt) : [];

  const ask = (title: string, message: string, action: () => void) => setConfirm({ title, message, ok: "Delete", action });

  const mutate = async (fn: () => Promise<Content>, successMsg: string) => {
    try {
      const content = await fn();
      apply(content);
      toast(successMsg, "success");
    } catch (e) { toast(errMsg(e), "error"); }
  };

  const reorder = async (table: string, id: string, position: number) => {
    try {
      const content = await api.reorderItem(table, id, position);
      apply(content);
      toast("Reordered", "success");
    } catch (e) { toast(errMsg(e), "error"); }
  };

  /* ---- CRUD ---- */
  const saveClass = async (id: string | null, name: string, desc: string) => { if (!name.trim()) return; await mutate(() => id ? api.updateClass(id, name, desc) : api.createClass(uid(), name, desc), id ? "Class updated" : "Class created"); };
  const deleteClass = (c: ClassRoom) => ask("Delete class?", `"${c.name}" and all its data will be removed.`, async () => { await mutate(() => api.deleteClass(c.id), "Class deleted"); refresh(); window.location.href = "/admin"; });

  const saveStream = async (id: string | null, name: string, desc: string) => { if (!cls || !name.trim()) return; await mutate(() => id ? api.updateStream(cls.id, id, name, desc) : api.createStream(cls.id, uid(), name, desc), id ? "Stream updated" : "Stream created"); };
  const deleteStream = (s: Stream) => ask("Delete stream?", `"${s.name}" will be removed.`, async () => {
    await mutate(() => api.deleteStream(s.id), "Stream deleted");
    if (stream?.id === s.id) window.location.href = `/admin/${cls!.id}`;
  });

  const saveSubject = async (id: string | null, name: string, desc: string, streamId?: string) => { if (!cls || !name.trim()) return; await mutate(() => id ? api.updateSubject(cls.id, id, name, desc, streamId) : api.createSubject(cls.id, uid(), name, desc, streamId), id ? "Subject updated" : "Subject created"); };
  const deleteSubject = (s: Subject) => ask("Delete subject?", `"${s.name}" and all its chapters will be removed.`, async () => {
    await mutate(() => api.deleteSubject(s.id), "Subject deleted");
    if (subject?.id === s.id) window.location.href = `/admin/${cls!.id}`;
  });

  const saveChapter = async (id: string | null, name: string, desc: string) => { if (!subject || !name.trim()) return; await mutate(() => id ? api.updateChapter(subject.id, id, name, desc) : api.createChapter(subject.id, uid(), name, desc), id ? "Chapter updated" : "Chapter created"); };
  const deleteChapter = (ch: Chapter) => ask("Delete chapter?", `"${ch.name}" and all its data will be removed.`, async () => {
    await mutate(() => api.deleteChapter(ch.id), "Chapter deleted");
    if (chapter?.id === ch.id) window.location.href = `/admin/${cls!.id}/${stream!.id}/${subject!.id}`;
  });

  const saveNote = async (cid: string, id: string | null, title: string, content: string, published: boolean, kind: string = "text", driveUrl?: string) => {
    if (!title.trim()) return;
    await mutate(() => id ? api.updateNote(id, cid, title, content, published, kind, driveUrl) : api.createNote(cid, uid(), title, content, published, kind, driveUrl), id ? "Note updated" : "Note saved");
  };
  const deleteNote = (n: Note) => ask("Delete note?", `"${n.title}" will be removed.`, () => mutate(() => api.deleteNote(n.id), "Note deleted"));

  const saveQuestion = async (cid: string, id: string | null, q: { prompt: string; kind: api.QuestionKind; options?: { key: string; text: string }[]; answer?: string; explanation?: string; marks?: number; year?: string; tags?: string[] }) => {
    if (!q.prompt.trim()) return;
    await mutate(() => id ? api.updateQuestion(id, cid, q.prompt, q.kind, q) : api.createQuestion(cid, uid(), q.prompt, q.kind, q), id ? "Question updated" : "Question added");
  };
  const deleteQuestion = (q: Question) => ask("Delete question?", "This question will be removed.", () => mutate(() => api.deleteQuestion(q.id), "Question deleted"));

  const bulkDelete = (ids: string[], del: (id: string) => Promise<Content>) => {
    if (ids.length === 0) return;
    ask(`Delete ${ids.length} selected?`, "This cannot be undone.", async () => {
      try {
        for (const id of ids) await del(id);
        apply(await api.fetchContent());
        setSelected(new Set());
        toast("Deleted", "success");
      } catch (e) { toast(errMsg(e), "error"); }
    });
  };

  return (
    <AdminShell title={cls ? cls.name : chapter?.name || subject?.name || stream?.name || "Dashboard"} search={search} setSearch={setSearch} selectedClassId={cls?.id}>
      {confirm && <ConfirmDialog title={confirm.title} message={confirm.message} ok={confirm.ok} onCancel={() => setConfirm(null)} onConfirm={() => { const a = confirm.action; setConfirm(null); a(); }} />}
      {toastNode}

      {!cls ? (
        <Overview data={data} search={search} setSearch={setSearch} selected={selected} setSelected={setSelected}
          onBulkDelete={(ids: string[]) => { setSelected(new Set()); bulkDelete(ids, api.deleteClass); }} onSave={saveClass} onDelete={deleteClass} onReorder={(id: string, p: number) => reorder("classes", id, p)} />
      ) : chapter ? (
        <ChapterView chapter={chapter} subject={subject!} stream={stream} cls={cls} data={data} notes={notes} mcqs={mcqs} important={important} model={model}
          onReorderNote={(id: string, p: number) => reorder("notes", id, p)} onReorderQuestion={(id: string, p: number) => reorder("questions", id, p)}
          onSaveNote={saveNote} onDeleteNote={deleteNote} onSaveQuestion={saveQuestion} onDeleteQuestion={deleteQuestion} onRefresh={refresh} />
      ) : subject ? (
        <SubjectView cls={cls} stream={stream} subject={subject} chapters={chapters} data={data} search={search} setSearch={setSearch} selected={selected} setSelected={setSelected}
          onBulkDelete={(ids: string[]) => { setSelected(new Set()); bulkDelete(ids, api.deleteChapter); }} onSave={saveChapter} onDelete={deleteChapter} onReorder={(id: string, p: number) => reorder("chapters", id, p)} />
      ) : stream ? (
        <StreamView cls={cls} stream={stream} subjects={subjects} data={data} search={search} setSearch={setSearch} selected={selected} setSelected={setSelected}
          onBulkDelete={(ids: string[]) => { setSelected(new Set()); bulkDelete(ids, api.deleteSubject); }} onSave={saveSubject} onDelete={deleteSubject} onReorder={(id: string, p: number) => reorder("subjects", id, p)} />
      ) : (
        <ClassView cls={cls} streams={streams} data={data} search={search} setSearch={setSearch} selected={selected} setSelected={setSelected}
          onBulkDelete={(ids: string[]) => { setSelected(new Set()); bulkDelete(ids, api.deleteStream); }} onSave={saveStream} onDelete={deleteStream} onReorder={(id: string, p: number) => reorder("streams", id, p)} />
      )}
    </AdminShell>
  );
}

/* ═══════════════════ Overview — Classes ═══════════════════ */
function Overview({ data, search, setSearch, selected, setSelected, onBulkDelete, onSave, onDelete, onReorder }: any) {
  const [modal, setModal] = useState<any>(null);
  const list = data.classes.filter((c: ClassRoom) => c.name.toLowerCase().includes(search.toLowerCase()));
  const all = list.length > 0 && list.every((c: ClassRoom) => selected.has(c.id));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <StatGrid data={data} />
      <Toolbar search={search} setSearch={setSearch} searchPlaceholder="Search classes..." selectedCount={selected.size} onBulkDelete={() => onBulkDelete([...selected])} onClear={() => setSelected(new Set())} onCreate={() => setModal({ editing: null })} createLabel="New Class" />
      <div className="md-table-container">
        <table className="md-table">
          <thead><tr>
            <th style={{ width: 44 }}><M3Check checked={all} onChange={() => setSelected(all ? new Set() : new Set(list.map((c: ClassRoom) => c.id)))} /></th>
            <th>Class</th><th>Streams</th><th>Subjects</th><th>Chapters</th><th>Notes</th><th>MCQs</th><th style={{ textAlign: "right" }}>Actions</th>
          </tr></thead>
          <tbody>
            {list.length === 0 ? <tr><td colSpan={8} style={{ textAlign: "center", padding: 40 }}><p style={{ color: "var(--md-on-surface-variant)" }}>{search ? "No matches" : "No classes yet — create one"}</p></td></tr>
            : list.map((c: ClassRoom) => {
              const subCount = data.subjects.filter((s: Subject) => s.classId === c.id).length;
              const chCount = data.chapters.filter((ch: Chapter) => data.subjects.some((s: Subject) => s.id === ch.subjectId && s.classId === c.id)).length;
              const noteCount = data.notes.filter((n: Note) => data.chapters.some((ch: Chapter) => ch.id === n.chapterId && data.subjects.some((s: Subject) => s.id === ch.subjectId && s.classId === c.id && n.published !== false))).length;
              const qCount = data.questions.filter((q: Question) => data.chapters.some((ch: Chapter) => ch.id === q.chapterId && data.subjects.some((s: Subject) => s.id === ch.subjectId && s.classId === c.id && q.kind === "mcq"))).length;
              return (
                <tr key={c.id}>
                  <td onClick={(e) => e.stopPropagation()}><M3Check checked={selected.has(c.id)} onChange={() => { const n = new Set(selected); n.has(c.id) ? n.delete(c.id) : n.add(c.id); setSelected(n); }} /></td>
                  <td data-label="Class"><Link href={`/admin/${c.id}`} style={{ display: "flex", alignItems: "center", gap: 12, color: "inherit", textDecoration: "none" }}><span><div style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</div>{c.description && <div style={{ fontSize: 12, color: "var(--md-on-surface-variant)" }}>{c.description}</div>}</span></Link></td>
                  <td data-label="Streams"><Badge>{data.streams.filter((s: Stream) => s.classId === c.id).length}</Badge></td>
                  <td data-label="Subjects"><Badge>{subCount}</Badge></td>
                  <td data-label="Chapters"><Badge>{chCount}</Badge></td>
                  <td data-label="Notes"><Badge filled>{noteCount}</Badge></td>
                  <td data-label="MCQs"><Badge filled>{qCount}</Badge></td>
                  <td><RowActions pos={c.position ?? 0} count={list.length} onUp={() => onReorder(c.id, (c.position ?? 0) - 1)} onDown={() => onReorder(c.id, (c.position ?? 0) + 1)} onEdit={() => setModal({ editing: c })} onDelete={() => onDelete(c)} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {modal && <NameDescModal title="Class" editing={modal.editing} onSubmit={(n, d) => { onSave(modal.editing?.id ?? null, n, d); setModal(null); }} onClose={() => setModal(null)} />}
    </div>
  );
}

/* ═══════════════════ ClassView — Streams ═══════════════════ */
function ClassView({ cls, streams, data, search, setSearch, selected, setSelected, onBulkDelete, onSave, onDelete, onReorder }: any) {
  const [modal, setModal] = useState<any>(null);
  const list = streams.filter((s: Stream) => s.name.toLowerCase().includes(search.toLowerCase()));
  const all = list.length > 0 && list.every((s: Stream) => selected.has(s.id));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Breadcrumbs items={[{ label: "Dashboard", href: "/admin" }, { label: cls.name }]} />
      <Header title={cls.name} description={cls.description} badge={`${streams.length} streams · ${data.subjects.filter((s: Subject) => s.classId === cls.id).length} subjects`} />
      <Toolbar search={search} setSearch={setSearch} searchPlaceholder="Search streams..." selectedCount={selected.size} onBulkDelete={() => onBulkDelete([...selected])} onClear={() => setSelected(new Set())} onCreate={() => setModal({ editing: null })} createLabel="New Stream" />
      <div className="md-table-container">
        <table className="md-table">
          <thead><tr>
            <th style={{ width: 44 }}><M3Check checked={all} onChange={() => setSelected(all ? new Set() : new Set(list.map((s: Stream) => s.id)))} /></th>
            <th>Stream</th><th>Subjects</th><th>Chapters</th><th>Notes</th><th style={{ textAlign: "right" }}>Actions</th>
          </tr></thead>
          <tbody>
            {list.length === 0 ? <tr><td colSpan={6} style={{ textAlign: "center", padding: 40 }}><p style={{ color: "var(--md-on-surface-variant)" }}>No streams yet</p></td></tr>
            : list.map((s: Stream) => {
              const subs = data.subjects.filter((sub: Subject) => sub.streamId === s.id);
              const chaps = data.chapters.filter((ch: Chapter) => subs.some((sub: Subject) => sub.id === ch.subjectId));
              const noteCount = data.notes.filter((n: Note) => chaps.some((ch: Chapter) => ch.id === n.chapterId && n.published !== false)).length;
              return (
                <tr key={s.id}>
                  <td onClick={(e) => e.stopPropagation()}><M3Check checked={selected.has(s.id)} onChange={() => { const n = new Set(selected); n.has(s.id) ? n.delete(s.id) : n.add(s.id); setSelected(n); }} /></td>
                  <td data-label="Stream"><Link href={`/admin/${cls.id}/${s.id}`} style={{ display: "flex", alignItems: "center", gap: 12, color: "inherit", textDecoration: "none" }}><span><div style={{ fontWeight: 600, fontSize: 15 }}>{s.name}</div>{s.description && <div style={{ fontSize: 12, color: "var(--md-on-surface-variant)" }}>{s.description}</div>}</span></Link></td>
                  <td data-label="Subjects"><Badge>{subs.length}</Badge></td>
                  <td data-label="Chapters"><Badge>{chaps.length}</Badge></td>
                  <td data-label="Notes"><Badge filled>{noteCount}</Badge></td>
                  <td><RowActions pos={s.position ?? 0} count={list.length} onUp={() => onReorder(s.id, (s.position ?? 0) - 1)} onDown={() => onReorder(s.id, (s.position ?? 0) + 1)} onEdit={() => setModal({ editing: s })} onDelete={() => onDelete(s)} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {modal && <NameDescModal title="Stream" editing={modal.editing} onSubmit={(n, d) => { onSave(modal.editing?.id ?? null, n, d); setModal(null); }} onClose={() => setModal(null)} />}
    </div>
  );
}

/* ═══════════════════ StreamView — Subjects ═══════════════════ */
function StreamView({ cls, stream, subjects, data, search, setSearch, selected, setSelected, onBulkDelete, onSave, onDelete, onReorder }: any) {
  const [modal, setModal] = useState<any>(null);
  const list = subjects.filter((s: Subject) => s.name.toLowerCase().includes(search.toLowerCase()));
  const all = list.length > 0 && list.every((s: Subject) => selected.has(s.id));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Breadcrumbs items={[{ label: "Dashboard", href: "/admin" }, { label: cls.name, href: `/admin/${cls.id}` }, { label: stream.name }]} />
      <Header title={stream.name} description={stream.description} badge={`${subjects.length} subjects`} />
      <Toolbar search={search} setSearch={setSearch} searchPlaceholder="Search subjects..." selectedCount={selected.size} onBulkDelete={() => onBulkDelete([...selected])} onClear={() => setSelected(new Set())} onCreate={() => setModal({ editing: null })} createLabel="New Subject" />
      <div className="md-table-container">
        <table className="md-table">
          <thead><tr>
            <th style={{ width: 44 }}><M3Check checked={all} onChange={() => setSelected(all ? new Set() : new Set(list.map((s: Subject) => s.id)))} /></th>
            <th>Subject</th><th>Chapters</th><th>Notes</th><th>MCQs</th><th style={{ textAlign: "right" }}>Actions</th>
          </tr></thead>
          <tbody>
            {list.length === 0 ? <tr><td colSpan={6} style={{ textAlign: "center", padding: 40 }}><p style={{ color: "var(--md-on-surface-variant)" }}>No subjects yet</p></td></tr>
            : list.map((s: Subject) => {
              const chaps = data.chapters.filter((c: Chapter) => c.subjectId === s.id);
              const noteCount = data.notes.filter((n: Note) => chaps.some((ch: Chapter) => ch.id === n.chapterId && n.published !== false)).length;
              const qCount = data.questions.filter((q: Question) => chaps.some((ch: Chapter) => ch.id === q.chapterId && q.kind === "mcq")).length;
              return (
                <tr key={s.id}>
                  <td onClick={(e) => e.stopPropagation()}><M3Check checked={selected.has(s.id)} onChange={() => { const n = new Set(selected); n.has(s.id) ? n.delete(s.id) : n.add(s.id); setSelected(n); }} /></td>
                  <td data-label="Subject"><Link href={`/admin/${cls.id}/${stream.id}/${s.id}`} style={{ display: "flex", alignItems: "center", gap: 12, color: "inherit", textDecoration: "none" }}><span><div style={{ fontWeight: 600, fontSize: 15 }}>{s.name}</div>{s.description && <div style={{ fontSize: 12, color: "var(--md-on-surface-variant)" }}>{s.description}</div>}</span></Link></td>
                  <td data-label="Chapters"><Badge>{chaps.length}</Badge></td>
                  <td data-label="Notes"><Badge filled>{noteCount}</Badge></td>
                  <td data-label="MCQs"><Badge>{qCount}</Badge></td>
                  <td><RowActions pos={s.position ?? 0} count={list.length} onUp={() => onReorder(s.id, (s.position ?? 0) - 1)} onDown={() => onReorder(s.id, (s.position ?? 0) + 1)} onEdit={() => setModal({ editing: s })} onDelete={() => onDelete(s)} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {modal && <NameDescModal title="Subject" editing={modal.editing} onSubmit={(n, d) => { onSave(modal.editing?.id ?? null, n, d, stream.id); setModal(null); }} onClose={() => setModal(null)} />}
    </div>
  );
}

/* ═══════════════════ SubjectView — Chapters ═══════════════════ */
function SubjectView({ cls, stream, subject, chapters, data, search, setSearch, selected, setSelected, onBulkDelete, onSave, onDelete, onReorder }: any) {
  const [modal, setModal] = useState<any>(null);
  const list = chapters.filter((c: Chapter) => c.name.toLowerCase().includes(search.toLowerCase()));
  const all = list.length > 0 && list.every((c: Chapter) => selected.has(c.id));
  const sp = stream ? stream.id : "general";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <Breadcrumbs items={[{ label: "Dashboard", href: "/admin" }, { label: cls.name, href: `/admin/${cls.id}` }, ...(stream ? [{ label: stream.name, href: `/admin/${cls.id}/${sp}` }] : []), { label: subject.name }]} />
      <Header title={subject.name} description={subject.description} badge={`${chapters.length} chapters`} />
      <Toolbar search={search} setSearch={setSearch} searchPlaceholder="Search chapters..." selectedCount={selected.size} onBulkDelete={() => onBulkDelete([...selected])} onClear={() => setSelected(new Set())} onCreate={() => setModal({ editing: null })} createLabel="New Chapter" />
      <div className="md-table-container">
        <table className="md-table">
          <thead><tr>
            <th style={{ width: 44 }}><M3Check checked={all} onChange={() => setSelected(all ? new Set() : new Set(list.map((c: Chapter) => c.id)))} /></th>
            <th>Chapter</th><th>Notes</th><th>MCQs</th><th>Important</th><th>Model</th><th style={{ textAlign: "right" }}>Actions</th>
          </tr></thead>
          <tbody>
            {list.length === 0 ? <tr><td colSpan={7} style={{ textAlign: "center", padding: 40 }}><p style={{ color: "var(--md-on-surface-variant)" }}>No chapters yet</p></td></tr>
            : list.map((ch: Chapter) => {
              const nc = data.notes.filter((n: Note) => n.chapterId === ch.id).length;
              const mc = data.questions.filter((q: Question) => q.chapterId === ch.id && q.kind === "mcq").length;
              const ic = data.questions.filter((q: Question) => q.chapterId === ch.id && q.kind === "important").length;
              const mc2 = data.questions.filter((q: Question) => q.chapterId === ch.id && (q.kind === "model" || q.kind === "past")).length;
              return (
                <tr key={ch.id}>
                  <td onClick={(e) => e.stopPropagation()}><M3Check checked={selected.has(ch.id)} onChange={() => { const n = new Set(selected); n.has(ch.id) ? n.delete(ch.id) : n.add(ch.id); setSelected(n); }} /></td>
                  <td data-label="Chapter"><Link href={`/admin/${cls.id}/${sp}/${subject.id}/${ch.id}`} style={{ display: "flex", alignItems: "center", gap: 12, color: "inherit", textDecoration: "none" }}><span><div style={{ fontWeight: 600, fontSize: 15 }}>{ch.name}</div>{ch.description && <div style={{ fontSize: 12, color: "var(--md-on-surface-variant)" }}>{ch.description}</div>}</span></Link></td>
                  <td data-label="Notes"><Badge filled>{nc}</Badge></td>
                  <td data-label="MCQs"><Badge>{mc}</Badge></td>
                  <td data-label="Important"><Badge>{ic}</Badge></td>
                  <td data-label="Model"><Badge>{mc2}</Badge></td>
                  <td><RowActions pos={ch.position ?? 0} count={list.length} onUp={() => onReorder(ch.id, (ch.position ?? 0) - 1)} onDown={() => onReorder(ch.id, (ch.position ?? 0) + 1)} onEdit={() => setModal({ editing: ch })} onDelete={() => onDelete(ch)} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {modal && <NameDescModal title="Chapter" editing={modal.editing} onSubmit={(n, d) => { onSave(modal.editing?.id ?? null, n, d); setModal(null); }} onClose={() => setModal(null)} />}
    </div>
  );
}

/* ═══════════════════ ChapterView — Notes + Questions ═══════════════════ */
function ChapterView({ chapter, subject, stream, cls, data, notes, mcqs, important, model, onReorderNote, onReorderQuestion, onSaveNote, onDeleteNote, onSaveQuestion, onDeleteQuestion, onRefresh }: any) {
  const [tab, setTab] = useState<"notes" | "mcqs" | "important" | "model">("notes");

  const [showMcq, setShowMcq] = useState(false);
  const [editMcq, setEditMcq] = useState<Question | null>(null);
  const [showQuestionDialog, setShowQuestionDialog] = useState(false);
  const [editQuestion, setEditQuestion] = useState<Question | null>(null);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [importKind, setImportKind] = useState<"mcq" | "important" | "model">("mcq");
  const [sel, setSel] = useState<Set<string>>(new Set());
  const sp = stream ? `/${stream.id}` : "";
  const subp = `/${subject.id}`;

  const allChapterIds = subject ? data.chapters.filter((c: Chapter) => c.subjectId === subject.id).map((c: Chapter) => c.id) : [];
  const modelQuestions = data.questions.filter((q: Question) => (q.kind === "model" || q.kind === "past") && allChapterIds.includes(q.chapterId));

  const tabs = [
    { key: "notes" as const, label: "Notes", count: notes.length, icon: <FileText size={15} /> },
    { key: "mcqs" as const, label: "MCQs", count: mcqs.length, icon: <ListChecks size={15} /> },
    { key: "important" as const, label: "Important", count: important.length, icon: <Star size={15} /> },
    { key: "model" as const, label: "Model & Past", count: modelQuestions.length, icon: <ClipboardList size={15} /> },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs items={[{ label: "Dashboard", href: "/admin" }, { label: cls.name, href: `/admin/${cls.id}` }, ...(stream ? [{ label: stream.name, href: `/admin/${cls.id}${sp}` }] : []), { label: subject.name, href: `/admin/${cls.id}${sp}${subp}` }, { label: chapter.name }]} />

      {/* Header */}
      <div>
        <h1 style={{ fontSize: 28, fontWeight: 600, margin: 0, letterSpacing: "-0.5px", color: "var(--md-on-surface)" }}>{chapter.name}</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, fontSize: 13, color: "var(--md-on-surface-variant)" }}>
          <BookOpen size={14} />
          <span>{cls.name}</span>
          <ChevronRight size={12} style={{ color: "var(--md-outline)" }} />
          <span>{stream?.name ?? "General"}</span>
          <ChevronRight size={12} style={{ color: "var(--md-outline)" }} />
          <span>{subject.name}</span>
        </div>
      </div>

      {/* M3 Tabs */}
      <div style={{ display: "flex", background: "var(--md-surface-container, #f2f4f7)", borderRadius: 12, padding: 4, gap: 2 }}>
        {tabs.map((t) => (
          <button key={t.key} onClick={() => { setTab(t.key); setSel(new Set()); }} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "10px 8px", borderRadius: 10, border: "none", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 150ms ease", background: tab === t.key ? "var(--md-surface)" : "transparent", color: tab === t.key ? "var(--md-primary)" : "var(--md-on-surface-variant)", boxShadow: tab === t.key ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}>
            {t.icon}
            <span>{t.label}</span>
            <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 6px", borderRadius: 8, background: tab === t.key ? "var(--md-primary-container)" : "var(--md-surface-container-highest, #e1e3e8)", color: tab === t.key ? "var(--md-on-primary-container)" : "var(--md-on-surface-variant)" }}>{t.count}</span>
          </button>
        ))}
      </div>

      {/* Notes — single note per chapter */}
      {tab === "notes" && (<>
        <NoteEditor chapterId={chapter.id} chapterName={chapter.name} existingNote={notes[0] ?? null} onSave={onSaveNote} onDelete={notes[0] ? () => onDeleteNote(notes[0]) : undefined} />
      </>)}

      {/* MCQs */}
      {tab === "mcqs" && (<>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--md-surface-container-lowest, #fff)", borderRadius: 12, padding: "12px 16px", border: "1px solid var(--md-outline-variant)" }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: "var(--md-on-surface-variant)" }}>{mcqs.length} MCQs</div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => { setImportKind("mcq"); setShowImportDialog(true); }} className="md-btn md-btn-outlined"><Upload size={16} /> Import</button>
            <button onClick={() => { setEditMcq(null); setShowMcq(true); }} className="md-btn md-btn-filled"><Plus size={16} /> Create MCQ</button>
          </div>
        </div>
        <div className="md-table-container"><table className="md-table">
          <thead><tr><th style={{ width: 44 }}><M3Check checked={sel.size === mcqs.length && mcqs.length > 0} onChange={() => setSel(sel.size === mcqs.length ? new Set() : new Set(mcqs.map((q: Question) => q.id)))} /></th><th>Question</th><th>Options</th><th>Answer</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
          <tbody>
            {mcqs.length === 0 ? <tr><td colSpan={5} style={{ textAlign: "center", padding: 40 }}><p style={{ color: "var(--md-on-surface-variant)" }}>No MCQs yet</p></td></tr>
            : mcqs.map((q: Question) => (
              <tr key={q.id}>
                <td onClick={(e) => e.stopPropagation()}><M3Check checked={sel.has(q.id)} onChange={() => { const s = new Set(sel); s.has(q.id) ? s.delete(q.id) : s.add(q.id); setSel(s); }} /></td>
                <td data-label="Question" style={{ maxWidth: 300, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{q.prompt}</td>
                <td data-label="Options" style={{ color: "var(--md-on-surface-variant)" }}>{q.options ? `${q.options.length} options` : "-"}</td>
                <td data-label="Answer">{q.answer ? <Badge filled>{q.answer}</Badge> : "-"}</td>
                <td><RowActions pos={q.position ?? 0} count={mcqs.length} onUp={() => onReorderQuestion(q.id, (q.position ?? 0) - 1)} onDown={() => onReorderQuestion(q.id, (q.position ?? 0) + 1)} onEdit={() => { setEditMcq(q); setShowMcq(true); }} onDelete={() => onDeleteQuestion(q)} /></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </>)}

      {/* Important / Model */}
      {(tab === "important" || tab === "model") && (<>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--md-surface-container-lowest, #fff)", borderRadius: 12, padding: "12px 16px", border: "1px solid var(--md-outline-variant)" }}>
          <div style={{ fontSize: 13, fontWeight: 500, color: "var(--md-on-surface-variant)" }}>{(tab === "important" ? important : model).length} questions</div>
          <div style={{ display: "flex", gap: 8 }}>
            {tab === "important" && <button onClick={() => { setImportKind("important"); setShowImportDialog(true); }} className="md-btn md-btn-outlined"><Upload size={16} /> Import</button>}
            <button onClick={() => { setEditQuestion(null); setShowQuestionDialog(true); }} className="md-btn md-btn-filled"><Plus size={16} /> {tab === "model" ? "Create Model Question" : "Create Important Question"}</button>
          </div>
        </div>
        <div className="md-table-container"><table className="md-table">
          <thead><tr><th style={{ width: 44 }}><M3Check checked={sel.size === (tab === "important" ? important : model).length && (tab === "important" ? important : model).length > 0} onChange={() => { const list = tab === "important" ? important : model; setSel(sel.size === list.length ? new Set() : new Set(list.map((q: Question) => q.id))); }} /></th><th>Question</th><th>Marks</th><th>Year</th><th style={{ textAlign: "right" }}>Actions</th></tr></thead>
          <tbody>
            {(tab === "important" ? important : model).length === 0 ? <tr><td colSpan={5} style={{ textAlign: "center", padding: 40 }}><p style={{ color: "var(--md-on-surface-variant)" }}>No {tab} questions yet. Click the button above to create one.</p></td></tr>
            : (tab === "important" ? important : model).map((q: Question) => {
              const pos = q.position ?? 0;
              const count = tab === "important" ? important.length : model.length;
              return (
                <tr key={q.id}>
                  <td onClick={(e) => e.stopPropagation()}><M3Check checked={sel.has(q.id)} onChange={() => { const s = new Set(sel); s.has(q.id) ? s.delete(q.id) : s.add(q.id); setSel(s); }} /></td>
                  <td data-label="Question" style={{ maxWidth: 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{q.prompt}</td>
                  <td data-label="Marks">{q.marks ? <Badge filled>{q.marks}</Badge> : <span style={{ color: "var(--md-on-surface-variant)" }}>-</span>}</td>
                  <td data-label="Year">{q.year || <span style={{ color: "var(--md-on-surface-variant)" }}>-</span>}</td>
                  <td><RowActions pos={pos} count={count} onUp={() => onReorderQuestion(q.id, pos - 1)} onDown={() => onReorderQuestion(q.id, pos + 1)} onEdit={() => { setEditQuestion(q); setShowQuestionDialog(true); }} onDelete={() => onDeleteQuestion(q)} /></td>
                </tr>
              );
            })}
          </tbody>
        </table></div>
        {showQuestionDialog && <QuestionDialog editing={editQuestion} kind={tab as "important" | "model"} onClose={() => { setShowQuestionDialog(false); setEditQuestion(null); }} onSave={(prompt, marks, year, tags) => { onSaveQuestion(chapter.id, editQuestion?.id ?? null, { prompt, kind: tab as any, marks, year, tags }); setShowQuestionDialog(false); setEditQuestion(null); }} />}
      </>)}

      {/* Dialogs that work across all tabs */}
      {showMcq && <McqDialog editing={editMcq} onClose={() => { setShowMcq(false); setEditMcq(null); }} onSave={(prompt, options, answer, explanation) => { onSaveQuestion(chapter.id, editMcq?.id ?? null, { prompt, kind: "mcq", options, answer, explanation }); setShowMcq(false); setEditMcq(null); }} />}
      {showImportDialog && <BulkImportDialog chapterId={chapter.id} kind={importKind} onClose={() => setShowImportDialog(false)} onImported={async () => { await onRefresh(); }} />}
    </div>
  );
}

/* ═══════════════════ Shared Components ═══════════════════ */

function StatGrid({ data }: { data: Content }) {
  const items = [
    { icon: <GraduationCap size={22} />, value: data.classes.length, label: "Classes", gradient: "linear-gradient(135deg, var(--md-primary-container) 0%, rgba(103,80,164,0.08) 100%)", fg: "var(--md-primary)" },
    { icon: <Layers size={22} />, value: data.streams.length, label: "Streams", gradient: "linear-gradient(135deg, var(--md-tertiary-container) 0%, rgba(125,82,96,0.08) 100%)", fg: "var(--md-tertiary)" },
    { icon: <BookOpen size={22} />, value: data.subjects.length, label: "Subjects", gradient: "linear-gradient(135deg, var(--md-secondary-container) 0%, rgba(98,91,113,0.08) 100%)", fg: "var(--md-secondary)" },
    { icon: <FileText size={22} />, value: data.notes.length, label: "Notes", gradient: "linear-gradient(135deg, rgba(56,106,32,0.12) 0%, rgba(56,106,32,0.04) 100%)", fg: "var(--md-success)" },
    { icon: <HelpCircle size={22} />, value: data.questions.length, label: "Questions", gradient: "linear-gradient(135deg, var(--md-error-container) 0%, rgba(179,38,30,0.06) 100%)", fg: "var(--md-error)" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 }}>
      {items.map((it, i) => (
        <div
          key={it.label}
          className="md-state-layer"
          style={{
            background: it.gradient,
            borderRadius: 20,
            padding: "24px 20px",
            border: "1px solid var(--md-outline-variant)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
            cursor: "default",
            transition: "all 200ms cubic-bezier(0.2,0,0,1)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Decorative shape */}
          <div style={{
            position: "absolute",
            top: -12,
            right: -12,
            width: 64,
            height: 64,
            borderRadius: "var(--md-shape-full)",
            background: it.fg,
            opacity: 0.06,
          }} />
          <div style={{
            width: 48,
            height: 48,
            borderRadius: 16,
            background: "var(--md-surface)",
            color: it.fg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "var(--md-elevation-1)",
            position: "relative",
          }}>{it.icon}</div>
          <div style={{ position: "relative" }}>
            <div style={{ fontSize: 32, fontWeight: 800, fontVariantNumeric: "tabular-nums", color: "var(--md-on-surface)", lineHeight: 1, letterSpacing: "-0.5px" }}>{it.value}</div>
            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--md-on-surface-variant)", marginTop: 4 }}>{it.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Header({ title, description, badge }: { title: string; description?: string; badge: string }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <h1 style={{ fontSize: 24, fontWeight: 600, margin: 0, letterSpacing: "-0.3px", color: "var(--md-on-surface)" }}>{title}</h1>
        <span className="md-badge md-badge-filled" style={{ fontSize: 11 }}>{badge}</span>
      </div>
      {description && <p style={{ fontSize: 14, marginTop: 6, color: "var(--md-on-surface-variant)" }}>{description}</p>}
    </div>
  );
}

function Toolbar({ search, setSearch, searchPlaceholder, selectedCount, onBulkDelete, onClear, onCreate, createLabel }: any) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
      <div style={{ position: "relative", width: 280, maxWidth: "100%" }}>
        <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--md-on-surface-variant)" }} />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={searchPlaceholder} style={{ width: "100%", height: 44, padding: "0 12px 0 40px", border: "1px solid var(--md-outline)", borderRadius: 12, background: "var(--md-surface)", color: "var(--md-on-surface)", fontSize: 14, outline: "none", boxSizing: "border-box" }} />
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {selectedCount > 0 && <><span style={{ fontSize: 13, color: "var(--md-on-surface-variant)" }}>{selectedCount} selected</span><button onClick={onClear} className="md-btn md-btn-text">Clear</button><button onClick={onBulkDelete} className="md-btn md-btn-outlined" style={{ color: "var(--md-error)", borderColor: "var(--md-error)" }}><Trash2 size={14} /> Delete</button></>}
        <button onClick={onCreate} className="md-btn md-btn-filled"><Plus size={14} /> {createLabel}</button>
      </div>
    </div>
  );
}

function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--md-on-surface-variant)", flexWrap: "wrap" }}>
      {items.map((t, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight size={14} style={{ color: "var(--md-outline)", opacity: 0.5 }} />}
          {t.href ? (
            <Link href={t.href} style={{ color: "var(--md-primary)", textDecoration: "none", fontWeight: 500, padding: "2px 6px", borderRadius: 6, transition: "background 150ms" }} onMouseEnter={(e) => (e.currentTarget.style.background = "var(--md-primary-container)".replace(/\)/, ", 0.3)"))} onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>{t.label}</Link>
          ) : (
            <span style={{ color: "var(--md-on-surface)", fontWeight: 600 }}>{t.label}</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

function Badge({ children, filled, success }: { children: React.ReactNode; filled?: boolean; success?: boolean }) {
  return <span className={success === false ? "md-badge" : success ? "md-badge md-badge-success" : filled ? "md-badge md-badge-filled" : "md-badge md-badge-tonal"}>{children}</span>;
}

function M3Check({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return <button onClick={onChange} className={`md-checkbox ${checked ? "checked" : ""}`} style={{ background: checked ? "var(--md-primary)" : "transparent", borderColor: checked ? "var(--md-primary)" : "var(--md-on-surface-variant)" }}>{checked && <Check size={12} style={{ color: "var(--md-on-primary)" }} strokeWidth={3} />}</button>;
}

function RowActions({ pos, count, onUp, onDown, onEdit, onDelete }: { pos: number; count: number; onUp: () => void; onDown: () => void; onEdit: () => void; onDelete: () => void }) {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 4 }}>
      {pos > 0 && <span className="md-tooltip-wrap" data-tip="Move up"><button onClick={onUp} className="md-btn-icon" style={{ width: 34, height: 34 }}><ChevronUp size={16} /></button></span>}
      {pos < count - 1 && <span className="md-tooltip-wrap" data-tip="Move down"><button onClick={onDown} className="md-btn-icon" style={{ width: 34, height: 34 }}><ChevronDown size={16} /></button></span>}
      <span className="md-tooltip-wrap" data-tip="Edit"><button onClick={onEdit} className="md-btn-icon" style={{ width: 34, height: 34 }}><Pencil size={16} /></button></span>
      <span className="md-tooltip-wrap" data-tip="Delete"><button onClick={onDelete} className="md-btn-icon" style={{ width: 34, height: 34, color: "var(--md-error)" }}><Trash2 size={16} /></button></span>
    </div>
  );
}

/* ═══════════════════ Dialogs ═══════════════════ */
function NameDescModal({ title, editing, onSubmit, onClose }: { title: string; editing: any; onSubmit: (name: string, desc: string) => void; onClose: () => void }) {
  const [name, setName] = useState(editing?.name || "");
  const [desc, setDesc] = useState(editing?.description || "");
  const node = (<div className="md-dialog-backdrop" onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999 }}><div className="md-dialog" onClick={(e) => e.stopPropagation()}><div className="md-dialog-header"><h2 className="md-dialog-title">{editing ? `Edit ${title}` : `New ${title}`}</h2></div><div className="md-dialog-body" style={{ display: "flex", flexDirection: "column", gap: 16 }}><div className="md-text-field"><input value={name} onChange={(e) => setName(e.target.value)} placeholder=" " autoFocus /><label>Name</label></div><div className="md-text-field"><input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder=" " /><label>Description</label></div></div><div className="md-dialog-actions"><button onClick={onClose} className="md-btn md-btn-text">Cancel</button><button onClick={() => { if (name.trim()) { onSubmit(name, desc); onClose(); } }} className="md-btn md-btn-filled">Save</button></div></div></div>);
  return typeof document !== "undefined" ? createPortal(node, document.body) : node;
}

function ConfirmDialog({ title, message, ok, onCancel, onConfirm }: { title: string; message: string; ok: string; onCancel: () => void; onConfirm: () => void }) {
  const node = (<div className="md-dialog-backdrop" onClick={onCancel} style={{ position: "fixed", inset: 0, zIndex: 9999 }}><div className="md-dialog" onClick={(e) => e.stopPropagation()}><div className="md-dialog-header"><h2 className="md-dialog-title">{title}</h2></div><div className="md-dialog-body"><p style={{ color: "var(--md-on-surface-variant)" }}>{message}</p></div><div className="md-dialog-actions"><button onClick={onCancel} className="md-btn md-btn-text">Cancel</button><button onClick={onConfirm} className="md-btn md-btn-filled" style={{ background: "var(--md-error)", color: "var(--md-on-error)" }}>{ok}</button></div></div></div>);
  return typeof document !== "undefined" ? createPortal(node, document.body) : node;
}

function McqDialog({ editing, onClose, onSave }: { editing?: Question | null; onClose: () => void; onSave: (prompt: string, options: { key: string; text: string }[], answer: string, explanation: string) => void }) {
  const [prompt, setPrompt] = useState(editing?.prompt || "");
  const [options, setOptions] = useState<{ key: string; text: string }[]>(editing?.options?.length ? editing.options : [{ key: "A", text: "" }, { key: "B", text: "" }, { key: "C", text: "" }, { key: "D", text: "" }]);
  const [answer, setAnswer] = useState(editing?.answer || "A");
  const [explanation, setExplanation] = useState(editing?.explanation || "");
  const isEdit = !!editing;
  const update = (i: number, text: string) => { const n = [...options]; n[i] = { ...n[i], text }; setOptions(n); };
  const add = () => setOptions([...options, { key: String.fromCharCode(65 + options.length), text: "" }]);
  const remove = (i: number) => { if (options.length <= 2) return; const n = options.filter((_, j) => j !== i); setOptions(n); if (answer === options[i].key) setAnswer(n[0].key); };
  const can = prompt.trim() && options.filter((o) => o.text.trim()).length >= 2 && answer;
  const node = (<div className="md-dialog-backdrop" onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999 }}><div className="md-dialog" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}><div className="md-dialog-header"><h2 className="md-dialog-title">{isEdit ? "Edit MCQ" : "Create MCQ"}</h2></div><div className="md-dialog-body" style={{ maxHeight: "60vh", overflowY: "auto" }}><div className="md-text-field" style={{ marginBottom: 20 }}><input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder=" " /><label>Question</label></div><div style={{ marginBottom: 16 }}><div style={{ fontSize: 12, fontWeight: 500, color: "var(--md-on-surface-variant)", marginBottom: 8, letterSpacing: 0.5, textTransform: "uppercase" }}>Options</div>{options.map((opt, i) => (<div key={opt.key} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}><button onClick={() => setAnswer(opt.key)} style={{ width: 32, height: 32, borderRadius: 16, flexShrink: 0, border: answer === opt.key ? "2px solid var(--md-primary)" : "2px solid var(--md-outline)", background: answer === opt.key ? "var(--md-primary)" : "transparent", color: answer === opt.key ? "var(--md-on-primary)" : "var(--md-on-surface-variant)", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 150ms" }}>{opt.key}</button><input value={opt.text} onChange={(e) => update(i, e.target.value)} placeholder={`Option ${opt.key}`} style={{ flex: 1, height: 40, padding: "0 12px", border: "1px solid var(--md-outline)", borderRadius: 8, background: "transparent", color: "var(--md-on-surface)", fontSize: 14, outline: "none" }} />{options.length > 2 && <button onClick={() => remove(i)} style={{ width: 32, height: 32, borderRadius: 16, border: "none", background: "transparent", color: "var(--md-on-surface-variant)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Trash2 size={14} /></button>}</div>))}<button onClick={add} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", border: "1px dashed var(--md-outline)", borderRadius: 8, background: "transparent", color: "var(--md-primary)", fontSize: 13, fontWeight: 500, cursor: "pointer" }}><Plus size={14} /> Add option</button><div style={{ fontSize: 11, color: "var(--md-on-surface-variant)", marginTop: 6 }}>Click a letter to mark correct answer</div></div><div className="md-text-field"><input value={explanation} onChange={(e) => setExplanation(e.target.value)} placeholder=" " /><label>Explanation (optional)</label></div></div><div className="md-dialog-actions"><button onClick={onClose} className="md-btn md-btn-text">Cancel</button>          <button onClick={() => { if (can) onSave(prompt, options.filter((o) => o.text.trim()), answer, explanation); }} className="md-btn md-btn-filled" disabled={!can} style={{ opacity: can ? 1 : 0.5 }}>{isEdit ? "Save Changes" : "Create MCQ"}</button></div></div></div>);
  return typeof document !== "undefined" ? createPortal(node, document.body) : node;
}

function QuestionDialog({ editing, kind, onClose, onSave }: { editing?: Question | null; kind: "important" | "model"; onClose: () => void; onSave: (prompt: string, marks: number | undefined, year: string, tags: string[]) => void }) {
  const [prompt, setPrompt] = useState(editing?.prompt || "");
  const [marks, setMarks] = useState(editing?.marks?.toString() || "");
  const [year, setYear] = useState(editing?.year || "");
  const [tagText, setTagText] = useState(editing?.tags?.join(", ") || "");
  const isEdit = !!editing;
  const can = prompt.trim().length > 0;
  const node = (
    <div className="md-dialog-backdrop" onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
      <div className="md-dialog" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
        <div className="md-dialog-header"><h2 className="md-dialog-title">{isEdit ? `Edit ${kind === "model" ? "Model" : "Important"} Question` : `New ${kind === "model" ? "Model" : "Important"} Question`}</h2></div>
        <div className="md-dialog-body" style={{ maxHeight: "60vh", overflowY: "auto", display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="md-text-field"><textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder=" " rows={3} style={{ width: "100%", padding: "12px", border: "1px solid var(--md-outline)", borderRadius: 8, background: "transparent", color: "var(--md-on-surface)", fontSize: 14, outline: "none", resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} /><label>Question</label></div>
          <div style={{ display: "flex", gap: 12 }}>
            <div className="md-text-field" style={{ flex: 1 }}><input value={marks} onChange={(e) => setMarks(e.target.value.replace(/[^0-9]/g, ""))} placeholder=" " /><label>Marks</label></div>
            <div className="md-text-field" style={{ flex: 1 }}><input value={year} onChange={(e) => setYear(e.target.value)} placeholder=" " /><label>Year (e.g. 2081)</label></div>
          </div>
          <div className="md-text-field"><input value={tagText} onChange={(e) => setTagText(e.target.value)} placeholder=" " /><label>Tags (comma separated)</label></div>
        </div>
        <div className="md-dialog-actions">
          <button onClick={onClose} className="md-btn md-btn-text">Cancel</button>
          <button onClick={() => { if (can) { const tags = tagText.split(",").map((t) => t.trim()).filter(Boolean); onSave(prompt, marks ? Number(marks) : undefined, year, tags); } }} className="md-btn md-btn-filled" disabled={!can} style={{ opacity: can ? 1 : 0.5 }}>{isEdit ? "Save Changes" : "Create Question"}</button>
        </div>
      </div>
    </div>
  );
  return typeof document !== "undefined" ? createPortal(node, document.body) : node;
}

function NoteEditor({ chapterId, chapterName, existingNote, onSave, onDelete }: { chapterId: string; chapterName: string; existingNote: Note | null; onSave: (cid: string, id: string | null, title: string, content: string, published: boolean, kind: string, driveUrl?: string) => void; onDelete?: () => void }) {
  const [content, setContent] = useState(existingNote?.content || "");
  const [driveUrl, setDriveUrl] = useState(existingNote?.driveUrl || "");
  const [kind, setKind] = useState<"text" | "drive" | "both">((existingNote?.kind as any) || "text");
  const [published, setPublished] = useState(existingNote?.published !== false);
  const isEdit = !!existingNote;
  const canSave = kind === "drive" ? driveUrl.trim().length > 0 : true;

  const handleSave = () => {
    if (!canSave) return;
    onSave(chapterId, existingNote?.id ?? null, chapterName, content, published, kind, driveUrl || undefined);
  };

  const kindOptions: { value: "text" | "drive" | "both"; label: string; icon: React.ReactNode }[] = [
    { value: "text", label: "Text", icon: <FileText size={15} /> },
    { value: "drive", label: "Drive", icon: <FolderOpen size={15} /> },
    { value: "both", label: "Both", icon: <Layers size={15} /> },
  ];

  return (
    <div style={{ border: "1px solid var(--md-outline-variant)", borderRadius: "var(--md-shape-medium)", overflow: "hidden", background: "var(--md-surface-container-lowest)", boxShadow: "var(--md-elevation-1)" }}>
      {/* ── Header: Chapter Title + Kind Chips + Actions ── */}
      <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid var(--md-outline-variant)", background: "var(--md-surface-container-low)" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1, minWidth: 200 }}>
            {/* Chapter name as title (read-only) */}
            <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.3px", color: "var(--md-on-surface)" }}>
              {chapterName}
            </div>
            {/* M3 Filter Chips — Note Kind */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: "var(--md-outline)", textTransform: "uppercase", letterSpacing: 0.5, marginRight: 4 }}>
                Type
              </span>
              {kindOptions.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setKind(opt.value)}
                  className={`md-chip ${kind === opt.value ? "active" : ""}`}
                  style={{ height: 32, fontSize: 12, fontWeight: 500 }}
                >
                  {kind === opt.value && (
                    <span className="md-chip-check" style={{ marginLeft: -4 }}>
                      <Check size={14} strokeWidth={2.5} />
                    </span>
                  )}
                  {opt.icon}
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Actions: Switch + Delete + Save */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            {isEdit && onDelete && (
              <button
                onClick={onDelete}
                className="md-btn md-btn-text"
                style={{ color: "var(--md-error)", fontSize: 12, height: 36, padding: "0 12px" }}
              >
                <Trash2 size={14} /> Delete
              </button>
            )}
            {/* M3 Switch — Published / Draft */}
            <div className={`md-switch ${published ? "on" : ""}`} onClick={() => setPublished(!published)}>
              <div className="md-switch-track">
                <div className="md-switch-thumb" />
              </div>
              <div>
                <div className="md-switch-label">{published ? "Published" : "Draft"}</div>
                <div className="md-switch-sublabel" style={{ fontSize: 11, color: "var(--md-outline)", marginTop: 0 }}>
                  {published ? "Visible on site" : "Hidden from site"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Drive URL Field — M3 Outlined ── */}
      {(kind === "drive" || kind === "both") && (
        <div style={{ padding: "12px 24px", borderBottom: "1px solid var(--md-outline-variant)" }}>
          <div className="md-outlined-field">
            <input
              value={driveUrl}
              onChange={(e) => setDriveUrl(e.target.value)}
              placeholder=" "
              style={{ fontSize: 14, height: 48, padding: "18px 16px 6px" }}
            />
            <label style={{ fontSize: 14, top: 12 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <FolderOpen size={14} /> Google Drive URL
              </span>
            </label>
          </div>
        </div>
      )}

      {/* ── Markdown Editor — shown for text/both ── */}
      {(kind === "text" || kind === "both") && (
        <div style={{ minHeight: 300 }}>
          <MarkdownEditor
            value={content}
            onChange={setContent}
            placeholder="Write your note in markdown..."
            driveUrl={(kind === "both" && driveUrl) ? driveUrl : undefined}
          />
        </div>
      )}

      {/* ── Footer: Save ── */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 12, padding: "12px 24px", borderTop: "1px solid var(--md-outline-variant)", background: "var(--md-surface-container-low)" }}>
        {isEdit && (
          <span style={{ fontSize: 11, color: "var(--md-outline)", marginRight: "auto" }}>
            Last saved: {existingNote?.updatedAt ? new Date(existingNote.updatedAt).toLocaleDateString() : "—"}
          </span>
        )}
        <button
          onClick={handleSave}
          className="md-btn md-btn-filled"
          disabled={!canSave}
          style={{ opacity: canSave ? 1 : 0.5, height: 40, paddingLeft: 24, paddingRight: 24 }}
        >
          <Check size={16} />
          {isEdit ? "Save Changes" : "Save Note"}
        </button>
      </div>
    </div>
  );
}

function BulkImportDialog({ chapterId, kind, onClose, onImported }: { chapterId: string; kind: "mcq" | "important" | "model"; onClose: () => void; onImported: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [raw, setRaw] = useState<any[]>([]);
  const [errors, setErrors] = useState<Map<number, string[]>>(new Map());
  const [fileError, setFileError] = useState("");
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<{ success: number; errors: number; total: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const validate = (items: any[]): Map<number, string[]> => {
    const errs = new Map<number, string[]>();
    items.forEach((q, i) => {
      const rowErrors: string[] = [];
      if (!q.prompt || !String(q.prompt).trim()) rowErrors.push("Missing question text");
      if (q.marks !== undefined && q.marks !== null && (isNaN(Number(q.marks)) || Number(q.marks) < 0)) rowErrors.push("Marks must be a positive number");
      if (q.marks !== undefined && q.marks !== null && Number(q.marks) > 100) rowErrors.push("Marks cannot exceed 100");
      if (kind === "mcq") {
        if (!q.options || !Array.isArray(q.options) || q.options.length < 2) rowErrors.push("MCQ needs at least 2 options");
        else if (q.options.some((o: any) => !o.text || !String(o.text).trim())) rowErrors.push("All options must have text");
        if (!q.answer || !String(q.answer).trim()) rowErrors.push("MCQ needs a correct answer");
        else if (q.options && Array.isArray(q.options) && !q.options.some((o: any) => o.key === q.answer)) rowErrors.push(`Answer "${q.answer}" doesn't match any option key`);
      }
      if (q.year && !/^\d{4}$/.test(String(q.year).trim()) && !/^[\d\w\s-]+$/.test(String(q.year).trim())) rowErrors.push("Year format looks invalid");
      if (q.tags && !Array.isArray(q.tags)) rowErrors.push("Tags must be an array");
      if (rowErrors.length > 0) errs.set(i, rowErrors);
    });
    return errs;
  };

  const parseCSV = (text: string) => {
    const lines = text.trim().split("\n");
    if (lines.length < 2) throw new Error("CSV must have a header row and at least one data row");
    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase().replace(/["']/g, ""));
    const promptIdx = headers.findIndex((h) => h === "prompt" || h === "question");
    if (promptIdx === -1) throw new Error("CSV must have a 'prompt' or 'question' column");
    const explanationIdx = headers.indexOf("explanation");
    const marksIdx = headers.indexOf("marks");
    const yearIdx = headers.indexOf("year");
    const tagsIdx = headers.indexOf("tags");
    const answerIdx = headers.indexOf("answer");
    const optionsIdx = headers.indexOf("options");

    return lines.slice(1).filter((l) => l.trim()).map((line) => {
      const cols: string[] = [];
      let cur = "";
      let inQuote = false;
      for (const ch of line) {
        if (ch === '"') { inQuote = !inQuote; } else if (ch === "," && !inQuote) { cols.push(cur.trim()); cur = ""; } else { cur += ch; }
      }
      cols.push(cur.trim());
      const q: any = { prompt: cols[promptIdx]?.replace(/^"|"$/g, "") || "" };
      if (explanationIdx >= 0) q.explanation = cols[explanationIdx]?.replace(/^"|"$/g, "");
      if (marksIdx >= 0 && cols[marksIdx]) q.marks = Number(cols[marksIdx]);
      if (yearIdx >= 0) q.year = cols[yearIdx]?.replace(/^"|"$/g, "");
      if (tagsIdx >= 0) q.tags = cols[tagsIdx]?.replace(/^"|"$/g, "").split(";").map((t: string) => t.trim()).filter(Boolean);
      if (answerIdx >= 0) q.answer = cols[answerIdx]?.replace(/^"|"$/g, "");
      if (optionsIdx >= 0 && cols[optionsIdx]) {
        q.options = cols[optionsIdx].replace(/^"|"$/g, "").split("|").map((opt: string, i: number) => ({ key: String.fromCharCode(65 + i), text: opt.trim() }));
      }
      return q;
    });
  };

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > MAX_FILE_SIZE) { setFileError(`File too large (${(f.size / 1024 / 1024).toFixed(1)}MB). Maximum is 5MB.`); return; }
    setFile(f); setFileError(""); setResult(null);
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = reader.result as string;
        let parsed: any[];
        if (f.name.endsWith(".json")) {
          const data = JSON.parse(text);
          parsed = Array.isArray(data) ? data : data.questions || [];
        } else if (f.name.endsWith(".csv")) {
          parsed = parseCSV(text);
        } else { throw new Error("Unsupported file type. Use .json or .csv"); }
        if (parsed.length === 0) throw new Error("No questions found in file");
        if (parsed.length > 100) throw new Error("Maximum 100 questions per import");
        setRaw(parsed);
        setErrors(validate(parsed));
      } catch (err) { setFileError(err instanceof Error ? err.message : "Failed to parse file"); setRaw([]); setErrors(new Map()); }
    };
    reader.readAsText(f);
  };

  const validItems = raw.filter((_, i) => !errors.has(i));
  const errorCount = errors.size;
  const validCount = validItems.length;

  const doImport = async () => {
    if (validItems.length === 0) return;
    setImporting(true);
    try {
      const res = await api.bulkImport(chapterId, validItems, kind);
      if (res.ok) { setResult(res.summary); onImported(); } else { setFileError("Import failed"); }
    } catch (err) { setFileError(err instanceof Error ? err.message : "Import failed"); }
    setImporting(false);
  };

  const toggleRow = (idx: number) => {
    setRaw((prev) => {
      const next = [...prev];
      if (errors.has(idx)) {
        // Remove the error row from the list
        next.splice(idx, 1);
        setErrors(validate(next));
        return next;
      }
      return prev;
    });
  };

  const node = (
    <div className="md-dialog-backdrop" onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 9999 }}>
      <div className="md-dialog" style={{ maxWidth: 600 }} onClick={(e) => e.stopPropagation()}>
        <div className="md-dialog-header"><h2 className="md-dialog-title">Bulk Import {kind === "mcq" ? "MCQs" : "Questions"}</h2></div>
        <div className="md-dialog-body" style={{ maxHeight: "60vh", overflowY: "auto" }}>
          {result ? (
            <div style={{ textAlign: "center", padding: 20 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>{result.errors === 0 ? "✅" : "⚠️"}</div>
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Import Complete</div>
              <div style={{ fontSize: 14, color: "var(--md-on-surface-variant)", marginBottom: 16 }}>{result.success} of {result.total} imported{result.errors > 0 ? `, ${result.errors} failed` : ""}</div>
              <button onClick={onClose} className="md-btn md-btn-filled">Done</button>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: "var(--md-on-surface-variant)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>Upload File</div>
                <div onClick={() => fileInputRef.current?.click()} onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files?.[0]; if (f) { if (f.size > 5 * 1024 * 1024) { setFileError(`File too large (${(f.size / 1024 / 1024).toFixed(1)}MB). Maximum is 5MB.`); return; } setFile(f); setFileError(""); setResult(null); const reader = new FileReader(); reader.onload = () => { try { const text = reader.result as string; let parsed: any[]; if (f.name.endsWith(".json")) { const data = JSON.parse(text); parsed = Array.isArray(data) ? data : data.questions || []; } else if (f.name.endsWith(".csv")) { parsed = parseCSV(text); } else { throw new Error("Unsupported file type. Use .json or .csv"); } if (parsed.length === 0) throw new Error("No questions found"); if (parsed.length > 100) throw new Error("Maximum 100 questions"); setRaw(parsed); setErrors(validate(parsed)); } catch (err) { setFileError(err instanceof Error ? err.message : "Failed to parse"); setRaw([]); setErrors(new Map()); } }; reader.readAsText(f); } }} style={{ border: `2px dashed ${dragging ? "var(--md-primary)" : "var(--md-outline)"}`, borderRadius: 12, padding: 32, textAlign: "center", cursor: "pointer", background: dragging ? "var(--md-primary-container)" : file ? "var(--md-primary-container)" : "transparent", transition: "all 200ms" }}>
                  <input ref={fileInputRef} type="file" accept=".json,.csv" onChange={handleFile} style={{ display: "none" }} />
                  {file ? (
                    <div><div style={{ fontSize: 14, fontWeight: 500 }}>{file.name}</div><div style={{ fontSize: 12, color: "var(--md-on-surface-variant)", marginTop: 4 }}>{raw.length} questions parsed</div></div>
                  ) : (
                    <div><div style={{ fontSize: 24, marginBottom: 8 }}>{dragging ? "📥" : "📁"}</div><div style={{ fontSize: 14, color: "var(--md-on-surface-variant)" }}>{dragging ? "Drop file here" : "Click or drag a JSON/CSV file here"}</div><div style={{ fontSize: 12, color: "var(--md-outline)", marginTop: 4 }}>Max 100 questions per import</div></div>
                  )}
                </div>
              </div>
              {fileError && <div style={{ padding: "12px 16px", borderRadius: 12, background: "var(--md-error-container)", color: "var(--md-on-error-container)", fontSize: 13, marginBottom: 16 }}>{fileError}</div>}
              {raw.length > 0 && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: "var(--md-on-surface-variant)", textTransform: "uppercase", letterSpacing: 0.5 }}>Preview</div>
                    <div style={{ display: "flex", gap: 8, fontSize: 12 }}>
                      <span style={{ color: "var(--md-primary)", fontWeight: 600 }}>{validCount} valid</span>
                      {errorCount > 0 && <span style={{ color: "var(--md-error)", fontWeight: 600 }}>{errorCount} errors</span>}
                    </div>
                  </div>
                  <div style={{ maxHeight: 300, overflowY: "auto", border: "1px solid var(--md-outline-variant)", borderRadius: 8 }}>
                    {raw.map((q, i) => {
                      const rowErrors = errors.get(i);
                      const hasError = !!rowErrors;
                      return (
                        <div key={i} style={{ padding: "10px 14px", borderBottom: i < raw.length - 1 ? "1px solid var(--md-outline-variant)" : "none", fontSize: 13, background: hasError ? "var(--md-error-container, #ffdad6)" : "transparent", borderLeft: hasError ? "3px solid var(--md-error, #ba1a1a)" : "3px solid transparent", transition: "background 150ms" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontWeight: 500, marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                {hasError && <span style={{ color: "var(--md-error)", marginRight: 6 }}>*</span>}
                                {q.prompt || <span style={{ color: "var(--md-error)", fontStyle: "italic" }}>(empty)</span>}
                              </div>
                              <div style={{ fontSize: 11, color: "var(--md-on-surface-variant)", display: "flex", gap: 12, flexWrap: "wrap" }}>
                                {q.marks !== undefined && q.marks !== null && <span>Marks: {q.marks}</span>}
                                {q.year && <span>Year: {q.year}</span>}
                                {q.answer && <span>Answer: {q.answer}</span>}
                                {q.options && <span>{q.options.length} options</span>}
                                {q.tags && q.tags.length > 0 && <span>Tags: {q.tags.join(", ")}</span>}
                              </div>
                              {hasError && (
                                <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 2 }}>
                                  {rowErrors!.map((err, ei) => (
                                    <div key={ei} style={{ fontSize: 11, color: "var(--md-error, #ba1a1a)", display: "flex", alignItems: "center", gap: 4 }}>
                                      <span style={{ fontSize: 10 }}>●</span> {err}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                            {hasError && (
                              <button onClick={() => toggleRow(i)} style={{ flexShrink: 0, width: 28, height: 28, borderRadius: 14, border: "none", background: "var(--md-error)", color: "var(--md-on-error)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: 8 }} title="Remove this row">
                                <Trash2 size={14} />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {errorCount > 0 && (
                    <div style={{ marginTop: 8, padding: "8px 12px", borderRadius: 8, background: "var(--md-error-container, #ffdad6)", color: "var(--md-on-error-container, #410002)", fontSize: 12, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 14 }}>⚠️</span>
                      {errorCount} row{errorCount > 1 ? "s" : ""} have errors and will be skipped. Click ✕ to remove them.
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
        {!result && (
          <div className="md-dialog-actions">
            <button onClick={onClose} className="md-btn md-btn-text">Cancel</button>
            <button onClick={doImport} className="md-btn md-btn-filled" disabled={validCount === 0 || importing} style={{ opacity: validCount === 0 || importing ? 0.5 : 1 }}>
              {importing ? "Importing..." : `Import ${validCount} Question${validCount !== 1 ? "s" : ""}${errorCount > 0 ? ` (${errorCount} skipped)` : ""}`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
  return typeof document !== "undefined" ? createPortal(node, document.body) : node;
}