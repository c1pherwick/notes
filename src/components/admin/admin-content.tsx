"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  FileText,
  Trash2,
  Link2,
  Check,
  Star,
  ClipboardList,
  Newspaper,
} from "lucide-react";
import type { Chapter, Content, McqOption, Note, Question, QuestionKind } from "@/lib/types";
import type { NoteKind, QuestionInput } from "@/lib/types";
import {
  saveNoteApi,
  deleteNoteApi,
  saveMcqApi,
  saveImportantApi,
  savePaperApi,
  deleteQuestionApi,
} from "@/lib/api-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Select, Textarea } from "@/components/ui/input";
import { Field } from "@/components/admin/admin-form";
import { Modal } from "@/components/ui/modal";
import { RowButtonGroup, useAdminMutate } from "@/components/admin/admin-common";
import { RichEditor } from "@/components/admin/rich-editor";
import { cn, formatDate, uid } from "@/lib/utils";

function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0)
    return <span className="text-xs text-muted-foreground italic">no tags</span>;
  return (
    <span className="flex flex-wrap gap-1">
      {tags.map((t) => (
        <Badge key={t} variant="outline" className="text-[10px]">
          {t}
        </Badge>
      ))}
    </span>
  );
}

type ContentTab = "notes" | "mcq" | "important" | "modelpast";

const TABS: { key: ContentTab; label: string; icon: React.ReactNode }[] = [
  { key: "notes", label: "Notes", icon: <FileText className="h-3.5 w-3.5" /> },
  { key: "mcq", label: "MCQs", icon: <ClipboardList className="h-3.5 w-3.5" /> },
  { key: "important", label: "Important", icon: <Star className="h-3.5 w-3.5" /> },
  { key: "modelpast", label: "Model Questions", icon: <Newspaper className="h-3.5 w-3.5" /> },
];

export function AdminContent({
  content,
  chapter,
  classId,
  subjectId,
  busy,
  run,
  onSaved,
}: {
  content: Content;
  chapter: Chapter;
  classId: string;
  subjectId: string;
  busy: boolean;
  run: ReturnType<typeof useAdminMutate>["run"];
  onSaved: (c: Content) => void;
}) {
  const [tab, setTab] = useState<ContentTab>("notes");
  const notes = content.notes.filter((n) => n.chapterId === chapter.id);
  const questions = content.questions.filter((q) => q.chapterId === chapter.id);

  const counts: Record<ContentTab, number> = {
    notes: notes.length,
    mcq: questions.filter((q) => q.kind === "mcq").length,
    important: questions.filter((q) => q.kind === "important").length,
    modelpast: questions.filter((q) => q.kind === "model" || q.kind === "past").length,
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1 rounded-lg border bg-card p-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              tab === t.key
                ? "bg-foreground text-background shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {t.icon}
            {t.label}
            <span
              className={cn(
                "rounded-full px-1.5 text-[11px] font-semibold",
                tab === t.key ? "bg-background/20 text-background" : "bg-muted text-muted-foreground",
              )}
            >
              {counts[t.key]}
            </span>
          </button>
        ))}
      </div>

      {tab === "notes" && <NotesManager notes={notes} chapterId={chapter.id} classId={classId} subjectId={subjectId} busy={busy} run={run} onSaved={onSaved} />}
      {tab === "mcq" && <McqManager questions={questions.filter((q) => q.kind === "mcq")} chapterId={chapter.id} classId={classId} subjectId={subjectId} busy={busy} run={run} onSaved={onSaved} />}
      {tab === "important" && <ImportantManager questions={questions.filter((q) => q.kind === "important")} chapterId={chapter.id} classId={classId} subjectId={subjectId} busy={busy} run={run} onSaved={onSaved} />}
      {tab === "modelpast" && <PaperManager questions={questions.filter((q) => q.kind === "model" || q.kind === "past")} chapterId={chapter.id} classId={classId} subjectId={subjectId} busy={busy} run={run} onSaved={onSaved} />}
    </div>
  );
}

// ---------- Notes ----------
type NoteDraft = { title: string; content: string; driveUrl: string };

// A chapter holds a single note. The editor renders inline (no popup) so you
// can build out the whole chapter's content — equations, tables, lists, code —
// all in one place.
function NotesManager({
  notes,
  chapterId,
  classId,
  subjectId,
  busy,
  run,
  onSaved,
}: {
  notes: Note[];
  chapterId: string;
  classId: string;
  subjectId: string;
  busy: boolean;
  run: ReturnType<typeof useAdminMutate>["run"];
  onSaved: (c: Content) => void;
}) {
  const current = notes[0] ?? null;

  const save = async (draft: NoteDraft, published: boolean) => {
    if (!draft.title.trim()) return;
    const content = draft.content;
    const driveUrl = draft.driveUrl.trim();
    const kind: NoteKind = driveUrl && content ? "both" : driveUrl ? "drive" : "text";
    const next = await run(
      () =>
        saveNoteApi({
          id: current?.id ?? uid(),
          chapterId,
          classId,
          subjectId,
          title: draft.title.trim(),
          kind,
          content,
          driveUrl: driveUrl || undefined,
          published,
        }),
      published ? "Note published." : "Draft saved.",
    );
    if (next) onSaved(next);
  };

  return (
    <div>
      <div className="mb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <FileText className="h-4 w-4" />
            Chapter note
          </div>
          {current && (
            <div className="flex items-center gap-2">
              {current.published === false ? (
                <Badge variant="warning">Draft</Badge>
              ) : (
                <Badge variant="success">Published</Badge>
              )}
              <span className="text-[11px] text-muted-foreground">
                {formatDate(current.updatedAt)}
              </span>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-xs text-destructive hover:text-destructive"
                onClick={async () => {
                  if (!window.confirm(`Delete this chapter note?`)) return;
                  const next = await run(
                    () => deleteNoteApi({ id: current.id, classId, subjectId, chapterId }),
                    "Note deleted.",
                  );
                  if (next) onSaved(next);
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}
        </div>
      </div>

      <NoteForm
        key={current?.id ?? "new"}
        initial={current ?? undefined}
        busy={busy}
        hasExisting={Boolean(current)}
        onSave={async (d) => save(d, current?.published !== false)}
        onPublish={async (d) => save(d, true)}
      />
    </div>
  );
}

function NoteForm({
  initial,
  busy,
  hasExisting,
  onSave,
  onPublish,
}: {
  initial?: Note;
  busy: boolean;
  hasExisting: boolean;
  onSave: (d: NoteDraft) => void;
  onPublish: (d: NoteDraft) => void;
}) {
  const [draft, setDraft] = useState<NoteDraft>({
    title: initial?.title ?? "",
    content: initial?.content ?? "",
    driveUrl: initial?.driveUrl ?? "",
  });
  const [driveOpen, setDriveOpen] = useState(Boolean(draft.driveUrl));
  const dirty = draft.title.trim() !== (initial?.title ?? "") || draft.content !== (initial?.content ?? "") || draft.driveUrl.trim() !== (initial?.driveUrl ?? "");

  return (
    <div className="space-y-3">
      <Field label="Title">
        <Input
          value={draft.title}
          onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          placeholder="Newton's Laws – Summary"
        />
      </Field>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Content
          </Label>
          {driveOpen ? (
            <button
              type="button"
              onClick={() => { setDriveOpen(false); setDraft({ ...draft, driveUrl: "" }); }}
              className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive/40 hover:text-destructive"
            >
              <Link2 className="h-3 w-3" /> Remove drive link
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setDriveOpen(true)}
              className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              <Link2 className="h-3 w-3" /> Add drive link
            </button>
          )}
        </div>
        <RichEditor
          value={draft.content}
          onChange={(content) => setDraft({ ...draft, content })}
          placeholder="Type your note content…"
        />
        <p className="text-xs text-muted-foreground">
          Full toolbar: headings, bold/italic, equations, tables, lists, code, quotes, links,
          alignment, superscript/subscript and more.
        </p>
      </div>

      {driveOpen && (
        <Field
          label="Google Drive link"
          hint="Paste a link like https://drive.google.com/file/d/XXXXXX/view — it will be embedded as a live preview in the same note."
        >
          <Input
            value={draft.driveUrl}
            onChange={(e) => setDraft({ ...draft, driveUrl: e.target.value })}
            placeholder="https://drive.google.com/file/d/…/view"
          />
        </Field>
      )}

      <div className="flex items-center justify-between gap-2 border-t pt-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          {hasExisting ? (
            initial?.published === false ? (
              <Badge variant="warning">Currently a draft</Badge>
            ) : (
              <Badge variant="success">Published</Badge>
            )
          ) : (
            <span>New note — use “Publish” to show it on the site.</span>
          )}
          {dirty && <span className="text-muted-foreground/70">Unsaved changes</span>}
        </div>
        <div className="flex shrink-0 gap-2">
          <Button variant="outline" size="sm" disabled={!draft.title.trim() || busy} onClick={() => onSave(draft)}>
            Save draft
          </Button>
          <Button size="sm" disabled={!draft.title.trim() || busy} onClick={() => onPublish(draft)}>
            Publish
          </Button>
        </div>
      </div>
    </div>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <span className={cn("block", className)}>{children}</span>;
}

// ---------- MCQs ----------
type McqDraft = {
  prompt: string;
  options: McqOption[];
  answer: string;
  explanation: string;
  marks: string;
};

function McqManager({
  questions,
  chapterId,
  classId,
  subjectId,
  busy,
  run,
  onSaved,
}: {
  questions: Question[];
  chapterId: string;
  classId: string;
  subjectId: string;
  busy: boolean;
  run: ReturnType<typeof useAdminMutate>["run"];
  onSaved: (c: Content) => void;
}) {
  const [popup, setPopup] = useState<Question | null | "new">(null);

  const defaultOptions = () =>
    ["A", "B", "C", "D"].map((k) => ({ key: k, text: "" })) as McqOption[];

  const save = async (draft: McqDraft, editing: Question | null) => {
    if (!draft.prompt.trim()) {
      window.alert("Enter the question first.");
      return;
    }
    const options = draft.options.filter((o) => o.text.trim());
    if (options.length < 2) {
      window.alert("Add at least two options.");
      return;
    }
    const next = await run(
      () =>
        saveMcqApi({
          id: editing?.id ?? uid(),
          chapterId,
          classId,
          subjectId,
          kind: "mcq",
          prompt: draft.prompt.trim(),
          options,
          answer: options.some((o) => o.key === draft.answer) ? draft.answer : options[0].key,
          explanation: draft.explanation.trim() || undefined,
          marks: draft.marks ? Number(draft.marks) : undefined,
          tags: [],
        }),
      editing ? "MCQ updated." : "MCQ added.",
    );
    if (next) {
      onSaved(next);
      setPopup(null);
    }
  };

  const toDraft = (q?: Question): McqDraft => ({
    prompt: q?.prompt ?? "",
    options: q?.options?.length ? q.options : defaultOptions(),
    answer: q?.answer ?? (q?.options?.[0]?.key ?? ""),
    explanation: q?.explanation ?? "",
    marks: q?.marks ? String(q.marks) : "",
  });

  return (
    <div>
      {questions.length > 0 && (
        <div className="mb-3 flex justify-end">
          <Button variant="outline" size="sm" onClick={() => setPopup("new")}>
            <Plus className="h-3.5 w-3.5" /> Add MCQ
          </Button>
        </div>
      )}

      {questions.length === 0 && !popup && (
        <div className="py-10 text-center">
          <ClipboardList className="mx-auto h-6 w-6 text-muted-foreground" />
          <p className="mt-2 text-sm text-muted-foreground">No MCQs yet.</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => setPopup("new")}>
            <Plus className="h-3.5 w-3.5" /> Add MCQ
          </Button>
        </div>
      )}

      <div className="space-y-2">
        {questions.map((q, i) => (
          <div key={q.id} className="flex items-start gap-3 rounded-lg border px-3 py-2.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{q.prompt}</p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="font-semibold text-success">Answer: {q.answer}</span>
                {q.marks ? <Badge variant="secondary">{q.marks} marks</Badge> : null}
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                {(q.options ?? []).map((o) => `${o.key}: ${o.text}`).join("  ·  ")}
              </p>
            </div>
            <RowButtonGroup
              busy={busy}
              onEdit={() => setPopup(q)}
              onDelete={async () => {
                if (!window.confirm("Delete this MCQ?")) return;
                const next = await run(
                  () => deleteQuestionApi({ id: q.id, classId, subjectId, chapterId, kind: q.kind }),
                  "MCQ deleted.",
                );
                if (next) onSaved(next);
              }}
            />
          </div>
        ))}
      </div>

      {popup && (
        <Modal
          title={popup === "new" ? "Add MCQ" : "Edit MCQ"}
          size="lg"
          onClose={() => setPopup(null)}
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setPopup(null)}>Cancel</Button>
              <Button size="sm" disabled={busy} onClick={() => save(toDraft(popup === "new" ? undefined : popup), popup === "new" ? null : popup)}>
                Save MCQ
              </Button>
            </>
          }
        >
          <McqForm key={popup === "new" ? "new" : popup.id} initial={toDraft(popup === "new" ? undefined : popup)} busy={busy} onSave={(d) => save(d, popup === "new" ? null : popup)} />
        </Modal>
      )}
    </div>
  );
}

function McqForm({
  initial,
  busy,
  onSave,
}: {
  initial: McqDraft;
  busy: boolean;
  onSave: (d: McqDraft) => void;
}) {
  const [draft, setDraft] = useState<McqDraft>(initial);

  const setOptionText = (i: number, text: string) =>
    setDraft({ ...draft, options: draft.options.map((o, j) => (j === i ? { ...o, text } : o)) });
  const removeOption = (i: number) => setDraft({ ...draft, options: draft.options.filter((_, j) => j !== i) });
  const addOption = () =>
    setDraft({
      ...draft,
      options: [...draft.options, { key: String.fromCharCode(65 + draft.options.length), text: "" }],
    });

  return (
    <div className="space-y-3">
      <Field label="Question">
        <Textarea rows={3} value={draft.prompt} onChange={(e) => setDraft({ ...draft, prompt: e.target.value })} placeholder="What is the SI unit of force?" />
      </Field>

      <div className="space-y-1.5">
        <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Options <span className="normal-case text-muted-foreground">— select the correct one</span>
        </span>
        <div className="space-y-2">
          {draft.options.map((opt, i) => (
            <div key={opt.key} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDraft({ ...draft, answer: opt.key })}
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-sm font-semibold transition-colors",
                  draft.answer === opt.key
                    ? "border-success bg-success/15 text-success"
                    : "border-input text-muted-foreground hover:border-foreground/40",
                )}
                title="Mark as correct answer"
              >
                {draft.answer === opt.key ? <Check className="h-4 w-4" /> : opt.key}
              </button>
              <Input value={opt.text} onChange={(e) => setOptionText(i, e.target.value)} placeholder={`Option ${opt.key}`} />
              {draft.options.length > 2 && (
                <Button type="button" variant="ghost" size="icon" className="h-8 w-8 shrink-0 text-muted-foreground" onClick={() => removeOption(i)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
        </div>
        {draft.options.length < 6 && (
          <Button type="button" variant="outline" size="sm" onClick={addOption}>
            <Plus className="h-3.5 w-3.5" /> Add option
          </Button>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_120px]">
        <Field label="Answer description" hint="Explain why this is the right answer — shown to students after they answer.">
          <Textarea rows={2} value={draft.explanation} onChange={(e) => setDraft({ ...draft, explanation: e.target.value })} placeholder="Because force is measured in newtons = kg·m/s²…" />
        </Field>
        <Field label="Marks">
          <Input type="number" min={1} value={draft.marks} onChange={(e) => setDraft({ ...draft, marks: e.target.value })} placeholder="1" />
        </Field>
      </div>

      <div className="flex justify-end">
        <Button size="sm" disabled={busy} onClick={() => onSave(draft)}>Save MCQ</Button>
      </div>
    </div>
  );
}

// ---------- Important questions ----------
type ImportantDraft = { prompt: string; answer: string; marks: string; tags: string };

function ImportantManager({
  questions,
  chapterId,
  classId,
  subjectId,
  busy,
  run,
  onSaved,
}: {
  questions: Question[];
  chapterId: string;
  classId: string;
  subjectId: string;
  busy: boolean;
  run: ReturnType<typeof useAdminMutate>["run"];
  onSaved: (c: Content) => void;
}) {
  const [popup, setPopup] = useState<Question | null | "new">(null);

  const toDraft = (q?: Question): ImportantDraft => ({
    prompt: q?.prompt ?? "",
    answer: q?.answer ?? "",
    marks: q?.marks ? String(q.marks) : "",
    tags: q?.tags?.join(", ") ?? "",
  });

  const save = async (draft: ImportantDraft, editing: Question | null) => {
    if (!draft.prompt.trim()) {
      window.alert("Enter the question first.");
      return;
    }
    const next = await run(
      () =>
        saveImportantApi({
          id: editing?.id ?? uid(),
          chapterId,
          classId,
          subjectId,
          kind: "important",
          prompt: draft.prompt.trim(),
          answer: draft.answer.trim() || undefined,
          marks: draft.marks ? Number(draft.marks) : undefined,
          tags: draft.tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      editing ? "Question updated." : "Question added.",
    );
    if (next) {
      onSaved(next);
      setPopup(null);
    }
  };

  return (
    <div>
      {questions.length > 0 && (
        <div className="mb-3 flex justify-end">
          <Button variant="outline" size="sm" onClick={() => setPopup("new")}>
            <Plus className="h-3.5 w-3.5" /> Add important question
          </Button>
        </div>
      )}

      {questions.length === 0 && !popup && (
        <div className="py-10 text-center">
          <Star className="mx-auto h-6 w-6 text-warning" />
          <p className="mt-2 text-sm text-muted-foreground">No important questions yet.</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => setPopup("new")}>
            <Plus className="h-3.5 w-3.5" /> Add
          </Button>
        </div>
      )}

      <div className="space-y-2">
        {questions.map((q, i) => (
          <div key={q.id} className="flex items-start gap-3 rounded-lg border px-3 py-2.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-warning/15 text-xs font-semibold text-warning">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {q.marks ? <Badge variant="warning">{q.marks} marks</Badge> : null}
              </div>
              <p className="mt-1 text-sm">{q.prompt}</p>
              {q.answer && <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">Answer: {q.answer}</p>}
              <p className="mt-1"><TagList tags={q.tags} /></p>
            </div>
            <RowButtonGroup
              busy={busy}
              onEdit={() => setPopup(q)}
              onDelete={async () => {
                if (!window.confirm("Delete this question?")) return;
                const next = await run(
                  () => deleteQuestionApi({ id: q.id, classId, subjectId, chapterId, kind: q.kind }),
                  "Question deleted.",
                );
                if (next) onSaved(next);
              }}
            />
          </div>
        ))}
      </div>

      {popup && (
        <Modal
          title={popup === "new" ? "Add important question" : "Edit important question"}
          size="lg"
          onClose={() => setPopup(null)}
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setPopup(null)}>Cancel</Button>
              <Button size="sm" disabled={busy} onClick={() => save(toDraft(popup === "new" ? undefined : popup), popup === "new" ? null : popup)}>
                Save question
              </Button>
            </>
          }
        >
          <ImportantForm key={popup === "new" ? "new" : popup.id} initial={toDraft(popup === "new" ? undefined : popup)} busy={busy} onSave={(d) => save(d, popup === "new" ? null : popup)} />
        </Modal>
      )}
    </div>
  );
}

function ImportantForm({
  initial,
  busy,
  onSave,
}: {
  initial: ImportantDraft;
  busy: boolean;
  onSave: (d: ImportantDraft) => void;
}) {
  const [draft, setDraft] = useState<ImportantDraft>(initial);

  return (
    <div className="space-y-3">
      <Field label="Question">
        <Textarea rows={3} value={draft.prompt} onChange={(e) => setDraft({ ...draft, prompt: e.target.value })} placeholder="Derive the equation v² = u² + 2as." />
      </Field>
      <Field label="Answer" hint="Shown when a student opens this question on the website.">
        <Textarea rows={4} value={draft.answer} onChange={(e) => setDraft({ ...draft, answer: e.target.value })} placeholder="Step-by-step answer / solution…" />
      </Field>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Marks">
          <Input type="number" min={1} value={draft.marks} onChange={(e) => setDraft({ ...draft, marks: e.target.value })} placeholder="3" />
        </Field>
        <Field label="Tags (comma separated)">
          <Input value={draft.tags} onChange={(e) => setDraft({ ...draft, tags: e.target.value })} placeholder="Most Asked" />
        </Field>
      </div>
      <div className="flex justify-end">
        <Button size="sm" disabled={busy} onClick={() => onSave(draft)}>Save question</Button>
      </div>
    </div>
  );
}

// ---------- Model / Past papers ----------
type PaperDraft = {
  kind: QuestionKind;
  prompt: string;
  paper: string;
  year: string;
  marks: string;
  tags: string;
  driveUrl: string;
};

type PaperGroup = { name: string; items: Question[] };

function PaperManager({
  questions,
  chapterId,
  classId,
  subjectId,
  busy,
  run,
  onSaved,
}: {
  questions: Question[];
  chapterId: string;
  classId: string;
  subjectId: string;
  busy: boolean;
  run: ReturnType<typeof useAdminMutate>["run"];
  onSaved: (c: Content) => void;
}) {
  const [questionPopup, setQuestionPopup] = useState<"new" | Question | "prefill" | null>(null);
  const [prefillPaper, setPrefillPaper] = useState<string | null>(null);
  const [linkTarget, setLinkTarget] = useState<PaperGroup | null>(null);
  const [linkInput, setLinkInput] = useState("");

  const groups = useMemo<PaperGroup[]>(() => {
    const map = new Map<string, Question[]>();
    for (const q of questions) {
      const key = q.paper?.trim() || (q.kind === "model" ? "Model Questions" : "Past Papers");
      const arr = map.get(key) ?? [];
      arr.push(q);
      map.set(key, arr);
    }
    return Array.from(map.entries())
      .map(([name, items]) => ({ name, items }))
      .sort((a, b) => (b.items[0]?.year ?? "").localeCompare(a.items[0]?.year ?? ""));
  }, [questions]);

  const paperNames = useMemo(
    () => Array.from(new Set(questions.map((q) => q.paper?.trim()).filter((p): p is string => Boolean(p)))),
    [questions],
  );

  const toInput = (q: Question): QuestionInput => ({
    id: q.id,
    chapterId: q.chapterId,
    kind: q.kind,
    prompt: q.prompt,
    options: q.options,
    answer: q.answer,
    explanation: q.explanation,
    marks: q.marks,
    year: q.year,
    paper: q.paper,
    driveUrl: q.driveUrl,
    tags: q.tags,
  });

  const saveQuestion = async (draft: PaperDraft, editing: Question | null) => {
    if (!draft.prompt.trim() && !draft.driveUrl.trim()) {
      window.alert("Enter a question, or paste a Drive link, or both.");
      return;
    }
    const next = await run(
      () =>
        savePaperApi({
          id: editing?.id ?? uid(),
          chapterId,
          classId,
          subjectId,
          kind: draft.kind,
          prompt: draft.prompt.trim(),
          paper: draft.paper.trim() || undefined,
          year: draft.year.trim() || undefined,
          marks: draft.marks ? Number(draft.marks) : undefined,
          driveUrl: draft.driveUrl.trim() || undefined,
          tags: draft.tags.split(",").map((t) => t.trim()).filter(Boolean),
        }),
      editing ? "Question updated." : "Question added.",
    );
    if (next) {
      onSaved(next);
      setQuestionPopup(null);
    }
  };

  const savePaperLink = async () => {
    if (!linkTarget || linkTarget.items.length === 0) return;
    const target = linkTarget.items[0];
    const next = await run(
      () =>
        savePaperApi({
          ...toInput(target),
          classId,
          subjectId,
          driveUrl: linkInput.trim() || undefined,
        }),
      "Paper link saved.",
    );
    if (next) {
      onSaved(next);
      setLinkTarget(null);
      setLinkInput("");
    }
  };

  const toDraft = (q?: Question): PaperDraft => ({
    kind: (q?.kind === "model" ? "model" : q?.kind === "past" ? "past" : "past") as QuestionKind,
    prompt: q?.prompt ?? "",
    paper: q?.paper ?? "",
    year: q?.year ?? "",
    marks: q?.marks ? String(q.marks) : "",
    tags: q?.tags?.join(", ") ?? "",
    driveUrl: q?.driveUrl ?? "",
  });

  return (
    <div>
      <div className="mb-3 flex justify-end">
        <Button variant="outline" size="sm" onClick={() => setQuestionPopup("new")}>
          <Plus className="h-3.5 w-3.5" /> Add question
        </Button>
      </div>

      {questions.length === 0 && !questionPopup && (
        <div className="py-10 text-center">
          <Newspaper className="mx-auto h-6 w-6 text-muted-foreground" />
          <p className="mt-2 text-sm text-muted-foreground">No model or past paper questions yet.</p>
          <Button variant="outline" size="sm" className="mt-3" onClick={() => setQuestionPopup("new")}>
            <Plus className="h-3.5 w-3.5" /> Add first question
          </Button>
        </div>
      )}

      <div className="space-y-4">
        {groups.map((group) => {
          const groupLink = group.items.find((q) => q.driveUrl)?.driveUrl;
          const isModelGroup = group.items.some((q) => q.kind === "model");
          return (
            <div key={group.name} className="overflow-hidden rounded-lg border">
              <div className="flex flex-wrap items-center gap-2 border-b bg-muted/40 px-3 py-2">
                <h4 className="text-sm font-semibold">{group.name}</h4>
                {group.items[0]?.year && <Badge variant="secondary">{group.items[0].year}</Badge>}
                <Badge variant={isModelGroup ? "warning" : "secondary"}>
                  {isModelGroup ? "Model" : "Past paper"}
                </Badge>
                <Badge variant="secondary">{group.items.length} questions</Badge>
                <span className="ml-auto flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => {
                      setQuestionPopup("prefill");
                      setPrefillPaper(group.name);
                    }}
                  >
                    <Plus className="h-3.5 w-3.5" /> Add
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 text-xs"
                    onClick={() => {
                      setLinkInput(groupLink ?? "");
                      setLinkTarget(group);
                    }}
                  >
                    <Link2 className="h-3.5 w-3.5" /> {groupLink ? "Edit link" : "Add link"}
                  </Button>
                </span>
              </div>
              {groupLink && (
                <div className="border-b px-3 py-2 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">Paper file attached:</span>{" "}
                  <a href={groupLink} target="_blank" rel="noreferrer" className="truncate text-primary hover:underline">
                    {groupLink}
                  </a>
                </div>
              )}
              {group.items.length === 0 ? (
                <p className="px-3 py-4 text-xs text-muted-foreground">No questions in this group.</p>
              ) : (
                <div className="divide-y">
                  {group.items.map((q, i) => (
                    <div key={q.id} className="flex items-start gap-3 px-3 py-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-muted text-xs font-semibold text-muted-foreground">{i + 1}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant={q.kind === "model" ? "warning" : "secondary"}>
                            {q.kind === "model" ? "Model Question" : "Past Paper"}
                          </Badge>
                          {q.driveUrl && (
                            <Badge variant="success" className="inline-flex items-center gap-1">
                              <Link2 className="h-3 w-3" /> Drive file
                            </Badge>
                          )}
                          {q.year && <span className="text-xs text-muted-foreground">{q.year}</span>}
                          {q.marks ? <Badge variant="secondary">{q.marks} marks</Badge> : null}
                        </div>
                        {q.prompt.trim() ? (
                          <p className="mt-1 text-sm">{q.prompt}</p>
                        ) : (
                          <p className="mt-1 text-xs italic text-muted-foreground">Paper file only (no typed question)</p>
                        )}
                        <p className="mt-1"><TagList tags={q.tags} /></p>
                      </div>
                      <RowButtonGroup
                        busy={busy}
                        onEdit={() => setQuestionPopup(q)}
                        onDelete={async () => {
                          if (!window.confirm("Delete this question?")) return;
                          const next = await run(
                            () => deleteQuestionApi({ id: q.id, classId, subjectId, chapterId, kind: q.kind }),
                            "Question deleted.",
                          );
                          if (next) onSaved(next);
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {questionPopup && (
        <Modal
          title={questionPopup === "new" ? "Add paper question" : "Edit question"}
          size="lg"
          onClose={() => { setQuestionPopup(null); setPrefillPaper(null); }}
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => { setQuestionPopup(null); setPrefillPaper(null); }}>Cancel</Button>
              <Button size="sm" disabled={busy} onClick={() => saveQuestion(toDraft(questionPopup === "new" || questionPopup === "prefill" ? undefined : questionPopup), questionPopup === "new" || questionPopup === "prefill" ? null : questionPopup)}>
                Save question
              </Button>
            </>
          }
        >
          <PaperForm
            key={questionPopup === "new" ? "new" : questionPopup === "prefill" ? `prefill-${prefillPaper}` : questionPopup.id}
            initial={{
              ...toDraft(questionPopup === "new" || questionPopup === "prefill" ? undefined : questionPopup),
              paper: questionPopup === "prefill" && prefillPaper ? prefillPaper : (questionPopup === "new" || questionPopup === "prefill" ? "" : questionPopup.paper ?? ""),
            }}
            paperNames={paperNames}
            busy={busy}
            onSave={(d) => saveQuestion(d, questionPopup === "new" || questionPopup === "prefill" ? null : questionPopup)}
          />
        </Modal>
      )}

      {linkTarget && (
        <Modal
          title={`Drive link for “${linkTarget.name}”`}
          onClose={() => setLinkTarget(null)}
          footer={
            <>
              <Button variant="ghost" size="sm" onClick={() => setLinkTarget(null)}>Cancel</Button>
              <Button size="sm" disabled={busy} onClick={savePaperLink}>
                {linkInput.trim() ? "Save link" : "Remove link"}
              </Button>
            </>
          }
        >
          <Field label="Google Drive link" hint="Paste the paper's share link — it will be embedded on the site for visitors.">
            <Input value={linkInput} onChange={(e) => setLinkInput(e.target.value)} placeholder="https://drive.google.com/file/d/…/view" />
          </Field>
          {linkTarget.items.find((q) => q.driveUrl)?.driveUrl && (
            <button type="button" onClick={() => setLinkInput("")} className="text-xs font-medium text-destructive hover:underline">
              Clear current link
            </button>
          )}
        </Modal>
      )}
    </div>
  );
}

function PaperForm({
  initial,
  paperNames,
  busy,
  onSave,
}: {
  initial: PaperDraft;
  paperNames: string[];
  busy: boolean;
  onSave: (d: PaperDraft) => void;
}) {
  const [draft, setDraft] = useState<PaperDraft>(initial);
  const datalistId = "paper-name-suggest";

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Type">
          <Select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value as QuestionKind })}>
            <option value="past">Past paper question</option>
            <option value="model">Model question</option>
          </Select>
        </Field>
        <Field label="Paper name" hint="Same name groups questions together.">
          <Input
            value={draft.paper}
            onChange={(e) => setDraft({ ...draft, paper: e.target.value })}
            placeholder="NEB Board Exam"
            list={datalistId}
          />
          <datalist id={datalistId}>
            {paperNames.map((p) => (
              <option key={p} value={p} />
            ))}
          </datalist>
        </Field>
        <Field label="Year">
          <Input value={draft.year} onChange={(e) => setDraft({ ...draft, year: e.target.value })} placeholder="2080" />
        </Field>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Marks">
          <Input type="number" min={1} value={draft.marks} onChange={(e) => setDraft({ ...draft, marks: e.target.value })} placeholder="3" />
        </Field>
        <Field label="Tags (comma separated)">
          <Input value={draft.tags} onChange={(e) => setDraft({ ...draft, tags: e.target.value })} placeholder="Model Question, Board 2079" />
        </Field>
      </div>

      <Field
        label="Question"
        hint="Type the question — or leave it empty and paste the paper's Drive link below."
      >
        <Textarea rows={4} value={draft.prompt} onChange={(e) => setDraft({ ...draft, prompt: e.target.value })} placeholder="Type the question, or a list of questions" />
      </Field>

      <Field
        label="Google Drive link (paper file)"
        hint="Optional — paste a Drive link to embed the whole paper file (PDF, images…) on the site."
      >
        <Input
          value={draft.driveUrl}
          onChange={(e) => setDraft({ ...draft, driveUrl: e.target.value })}
          placeholder="https://drive.google.com/file/d/…/view"
        />
      </Field>

      <div className="flex justify-end">
        <Button size="sm" disabled={busy} onClick={() => onSave(draft)}>Save question</Button>
      </div>
    </div>
  );
}