import { deleteNote, deleteQuestion, readContent, saveNote, saveQuestion } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";
import type { Content, Note, Question, NoteInput, QuestionInput, QuestionKind } from "@/lib/types";

export type AdminScope = {
  content: Content;
  classId: string;
  subjectId: string;
  chapterId: string;
};

export type AdminCtx = { params: Promise<Record<string, string>> };

export async function resolveScope(
  classId: string,
  subjectId: string,
  chapterId: string,
): Promise<{ scope?: AdminScope; error?: string }> {
  const res = await readContent();
  if (!res.ok || !res.content) {
    return { error: "error" in res ? res.error : "Failed to read content." };
  }
  const content = res.content;
  if (!content.classes.some((c) => c.id === classId)) return { error: "Class not found." };
  if (!content.subjects.some((s) => s.id === subjectId && s.classId === classId))
    return { error: "Subject not found in this class." };
  if (!content.chapters.some((c) => c.id === chapterId && c.subjectId === subjectId))
    return { error: "Chapter not found in this subject." };
  return { scope: { content, classId, subjectId, chapterId } };
}

export function kindFor(segment: string): QuestionKind {
  if (segment === "mcqs") return "mcq";
  if (segment === "important") return "important";
  if (segment === "model") return "model";
  return "past";
}

export function segmentFor(kind: QuestionKind): string {
  if (kind === "mcq") return "mcqs";
  if (kind === "important") return "important";
  if (kind === "model") return "model";
  return "past";
}

// ---------- Notes ----------

export async function listNotes(_req: Request, ctx: AdminCtx): Promise<Response> {
  const { classId, subjectId, chapterId } = await ctx.params;
  const { scope, error } = await resolveScope(classId, subjectId, chapterId);
  if (!scope) return json({ ok: false, error }, 404);
  const items: Note[] = scope.content.notes.filter((n) => n.chapterId === chapterId);
  return json({ ok: true, items });
}

export async function postNote(req: Request, ctx: AdminCtx): Promise<Response> {
  const { classId, subjectId, chapterId } = await ctx.params;
  const { error } = await resolveScope(classId, subjectId, chapterId);
  if (error) return json({ ok: false, error }, 404);
  const body = await readBody<NoteInput>(req);
  if (!body.id || !body.title?.trim()) {
    return json({ ok: false, error: "Note id and title are required." }, 400);
  }
  return respond(
    await saveNote({
      id: body.id,
      chapterId,
      categoryId: body.categoryId || undefined,
      title: body.title.trim(),
      kind: body.kind ?? "text",
      content: body.content ?? "",
      driveUrl: body.driveUrl || undefined,
      published: body.published,
    }),
  );
}

export async function patchNote(req: Request, ctx: AdminCtx): Promise<Response> {
  const { classId, subjectId, chapterId, noteId } = await ctx.params;
  const { scope, error } = await resolveScope(classId, subjectId, chapterId);
  if (!scope) return json({ ok: false, error }, 404);
  const existing = scope.content.notes.find((n) => n.id === noteId);
  if (!existing) return json({ ok: false, error: "Note not found." }, 404);
  const body = await readBody<Partial<NoteInput>>(req);
  return respond(
    await saveNote({
      ...existing,
      ...body,
      id: noteId,
      chapterId,
      title: (body.title ?? existing.title).trim(),
      published: body.published ?? existing.published,
    }),
  );
}

export async function deleteNoteRoute(_req: Request, ctx: AdminCtx): Promise<Response> {
  const { classId, subjectId, chapterId, noteId } = await ctx.params;
  const { scope, error } = await resolveScope(classId, subjectId, chapterId);
  if (!scope) return json({ ok: false, error }, 404);
  if (!scope.content.notes.some((n) => n.id === noteId))
    return json({ ok: false, error: "Note not found." }, 404);
  return respond(await deleteNote(noteId));
}

// ---------- Questions (MCQ / Important / Model / Past) ----------

export function listQuestions(kind: QuestionKind) {
  return async (_req: Request, ctx: AdminCtx): Promise<Response> => {
    const { classId, subjectId, chapterId } = await ctx.params;
    const { scope, error } = await resolveScope(classId, subjectId, chapterId);
    if (!scope) return json({ ok: false, error }, 404);
    const items: Question[] = scope.content.questions.filter(
      (q) => q.chapterId === chapterId && q.kind === kind,
    );
    return json({ ok: true, items });
  };
}

export function postQuestion(kind: QuestionKind) {
  return async (req: Request, ctx: AdminCtx): Promise<Response> => {
    const { classId, subjectId, chapterId } = await ctx.params;
    const { error } = await resolveScope(classId, subjectId, chapterId);
    if (error) return json({ ok: false, error }, 404);
    const body = await readBody<QuestionInput>(req);
    if (!body.id || !body.prompt?.trim()) {
      return json({ ok: false, error: "Question id and prompt are required." }, 400);
    }
    return respond(
      await saveQuestion({
        ...(body as QuestionInput),
        id: body.id,
        chapterId,
        kind,
      }),
    );
  };
}

export function patchQuestion(kind: QuestionKind) {
  return async (req: Request, ctx: AdminCtx): Promise<Response> => {
    const { classId, subjectId, chapterId, questionId } = await ctx.params;
    const { scope, error } = await resolveScope(classId, subjectId, chapterId);
    if (!scope) return json({ ok: false, error }, 404);
    const existing = scope.content.questions.find((q) => q.id === questionId);
    if (!existing) return json({ ok: false, error: "Question not found." }, 404);
    const body = await readBody<Partial<QuestionInput>>(req);
    return respond(
      await saveQuestion({
        ...existing,
        ...body,
        id: questionId,
        chapterId,
        kind,
      }),
    );
  };
}

export async function deleteQuestionRoute(_req: Request, ctx: AdminCtx): Promise<Response> {
  const { classId, subjectId, chapterId, questionId } = await ctx.params;
  const { scope, error } = await resolveScope(classId, subjectId, chapterId);
  if (!scope) return json({ ok: false, error }, 404);
  if (!scope.content.questions.some((q) => q.id === questionId))
    return json({ ok: false, error: "Question not found." }, 404);
  return respond(await deleteQuestion(questionId));
}