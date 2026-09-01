import "server-only";
import { assertAdmin } from "@/lib/auth";
import { getContent } from "@/lib/store";
import {
  deleteCategory as dbDeleteCategory,
  deleteChapter as dbDeleteChapter,
  deleteClass as dbDeleteClass,
  deleteNote as dbDeleteNote,
  deleteQuestion as dbDeleteQuestion,
  deleteStream as dbDeleteStream,
  deleteSubject as dbDeleteSubject,
  setPosition,
  upsertCategory,
  upsertChapter,
  upsertClass,
  upsertNote,
  upsertQuestion,
  upsertStream,
  upsertSubject,
} from "@/lib/store";
import type {
  Category,
  Chapter,
  ClassRoom,
  Content,
  Note,
  Question,
  Stream,
  Subject,
} from "@/lib/types";
import type { NoteInput, QuestionInput } from "@/lib/types";

export type { NoteInput, QuestionInput };

export type ActionResult =
  | { ok: true; content: Content }
  | { ok: false; error: string };

/** Returns an error message when the caller is not admin, otherwise null. */
async function denied(): Promise<string | null> {
  try {
    await assertAdmin();
    return null;
  } catch (e) {
    return e instanceof Error ? e.message : "Unauthorized: admin login required.";
  }
}

async function run(fn: () => Promise<void>, failMsg: string): Promise<ActionResult> {
  const d = await denied();
  if (d) return { ok: false, error: d };
  try {
    await fn();
    const content = await getContent();
    return { ok: true, content };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : failMsg };
  }
}

export async function readContent(): Promise<ActionResult> {
  const d = await denied();
  if (d) return { ok: false, error: d };
  try {
    const content = await getContent();
    return { ok: true, content };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to read content." };
  }
}

// ---------- Reset ----------

async function clearAll(): Promise<void> {
  const { deleteAll } = await import("@/lib/store");
  await deleteAll();
}

export async function resetContent(): Promise<ActionResult> {
  return run(clearAll, "Failed to reset content.");
}

// ---------- Classes ----------

export async function saveClass(
  cls: Pick<ClassRoom, "id" | "name" | "description">,
): Promise<ActionResult> {
  return run(async () => {
    const existing = (await getContent()).classes.find((c) => c.id === cls.id);
    await upsertClass({
      ...cls,
      createdAt: existing?.createdAt ?? Date.now(),
    });
  }, "Failed to save class.");
}

export async function deleteClass(classId: string): Promise<ActionResult> {
  return run(() => dbDeleteClass(classId), "Failed to delete class.");
}

// ---------- Streams ----------

export async function saveStream(
  st: Pick<Stream, "id" | "classId" | "name" | "description">,
): Promise<ActionResult> {
  return run(async () => {
    const existing = (await getContent()).streams.find((s) => s.id === st.id);
    await upsertStream({
      ...st,
      createdAt: existing?.createdAt ?? Date.now(),
    });
  }, "Failed to save stream.");
}

export async function deleteStream(streamId: string): Promise<ActionResult> {
  return run(() => dbDeleteStream(streamId), "Failed to delete stream.");
}

// ---------- Subjects ----------

export async function saveSubject(
  subj: Pick<Subject, "id" | "classId" | "streamId" | "name" | "description">,
): Promise<ActionResult> {
  return run(async () => {
    const existing = (await getContent()).subjects.find((s) => s.id === subj.id);
    await upsertSubject({
      ...subj,
      createdAt: existing?.createdAt ?? Date.now(),
    });
  }, "Failed to save subject.");
}

export async function deleteSubject(subjectId: string): Promise<ActionResult> {
  return run(() => dbDeleteSubject(subjectId), "Failed to delete subject.");
}

// ---------- Chapters ----------

export async function saveChapter(
  ch: Pick<Chapter, "id" | "subjectId" | "name" | "description">,
): Promise<ActionResult> {
  return run(async () => {
    const existing = (await getContent()).chapters.find((c) => c.id === ch.id);
    await upsertChapter({
      ...ch,
      createdAt: existing?.createdAt ?? Date.now(),
    });
  }, "Failed to save chapter.");
}

export async function deleteChapter(chapterId: string): Promise<ActionResult> {
  return run(() => dbDeleteChapter(chapterId), "Failed to delete chapter.");
}

// ---------- Categories ----------

export async function saveCategory(
  cat: Pick<Category, "id" | "chapterId" | "name">,
): Promise<ActionResult> {
  return run(async () => {
    const existing = (await getContent()).categories.find((c) => c.id === cat.id);
    await upsertCategory({
      ...cat,
      createdAt: existing?.createdAt ?? Date.now(),
    });
  }, "Failed to save category.");
}

export async function deleteCategory(categoryId: string): Promise<ActionResult> {
  return run(() => dbDeleteCategory(categoryId), "Failed to delete category.");
}

// ---------- Notes ----------

export async function saveNote(note: NoteInput): Promise<ActionResult> {
  return run(async () => {
    const existing = (await getContent()).notes.find((n) => n.id === note.id);
    const now = Date.now();
    const record: Note = existing
      ? {
          ...existing,
          ...note,
          published: note.published ?? existing.published,
          updatedAt: now,
        }
      : {
          ...note,
          published: note.published ?? true,
          createdAt: now,
          updatedAt: now,
        };
    await upsertNote(record);
  }, "Failed to save note.");
}

export async function deleteNote(noteId: string): Promise<ActionResult> {
  return run(() => dbDeleteNote(noteId), "Failed to delete note.");
}

// ---------- Questions ----------

export async function saveQuestion(q: QuestionInput): Promise<ActionResult> {
  return run(async () => {
    const existing = (await getContent()).questions.find((x) => x.id === q.id);
    const record: Question = existing
      ? { ...existing, ...q }
      : { ...q, createdAt: Date.now() };
    await upsertQuestion(record);
  }, "Failed to save question.");
}

export async function deleteQuestion(questionId: string): Promise<ActionResult> {
  return run(() => dbDeleteQuestion(questionId), "Failed to delete question.");
}

// ---------- Reorder ----------

export async function reorderItem(
  table: string,
  id: string,
  position: number,
): Promise<ActionResult> {
  return run(() => setPosition(table, id, position), "Failed to reorder.");
}
