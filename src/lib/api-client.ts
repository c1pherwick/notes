"use client";

import type { ClassRoom, Stream, Content, Subject, Chapter, Category, Note, NoteInput, Question, QuestionInput, QuestionKind } from "@/lib/types";

export type ApiResult = { ok: boolean; content?: Content; error?: string };

export type AdminPath = { classId: string; subjectId: string; chapterId: string };

export type ListResult<T> = { ok: boolean; items: T[]; error?: string };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    cache: "no-store",
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  return (await res.json()) as T;
}

function send(path: string, method: string, body?: unknown): Promise<ApiResult> {
  return request<ApiResult>(path, {
    method,
    body: body ? JSON.stringify(body) : undefined,
  });
}

// ---------- Global ----------
export const fetchContentApi = () => request<ApiResult>("/api/content");
export const resetContentApi = () => send("/api/content", "DELETE");

// ---------- Classes ----------
export const saveClassApi = (c: Pick<ClassRoom, "id" | "name" | "description">) =>
  send("/api/classes", "POST", c);
export const updateClassApi = (id: string, c: Pick<ClassRoom, "name" | "description">) =>
  send(`/api/classes/${id}`, "PATCH", c);
export const deleteClassApi = (id: string) => send(`/api/classes/${id}`, "DELETE");

// ---------- Streams ----------
export const saveStreamApi = (s: Pick<Stream, "id" | "classId" | "name" | "description">) =>
  send(`/api/classes/${s.classId}/streams`, "POST", s);
export const updateStreamApi = (s: Pick<Stream, "id" | "classId" | "name" | "description">) =>
  send(`/api/streams/${s.id}`, "PATCH", s);
export const deleteStreamApi = (id: string) => send(`/api/streams/${id}`, "DELETE");

// ---------- Subjects ----------
export const saveSubjectApi = (s: Pick<Subject, "id" | "classId" | "streamId" | "name" | "description">) =>
  send(`/api/classes/${s.classId}/subjects`, "POST", s);
export const updateSubjectApi = (s: Pick<Subject, "id" | "classId" | "streamId" | "name" | "description">) =>
  send(`/api/subjects/${s.id}`, "PATCH", s);
export const deleteSubjectApi = (id: string) => send(`/api/subjects/${id}`, "DELETE");

// ---------- Chapters ----------
export const saveChapterApi = (c: Pick<Chapter, "id" | "subjectId" | "name" | "description">) =>
  send(`/api/subjects/${c.subjectId}/chapters`, "POST", c);
export const updateChapterApi = (c: Pick<Chapter, "id" | "subjectId" | "name" | "description">) =>
  send(`/api/chapters/${c.id}`, "PATCH", c);
export const deleteChapterApi = (id: string) => send(`/api/chapters/${id}`, "DELETE");

// ---------- Categories ----------
export const saveCategoryApi = (cat: Pick<Category, "id" | "chapterId" | "name">) =>
  send(`/api/chapters/${cat.chapterId}/categories`, "POST", cat);
export const updateCategoryApi = (cat: Pick<Category, "id" | "chapterId" | "name">) =>
  send(`/api/categories/${cat.id}`, "PATCH", cat);
export const deleteCategoryApi = (id: string) => send(`/api/categories/${id}`, "DELETE");

// ---------- Notes (hierarchical admin API) ----------
const noteBase = (p: AdminPath) => `/api/admin/${p.classId}/${p.subjectId}/${p.chapterId}/notes`;

export const fetchAdminNotes = (p: AdminPath) => request<ListResult<Note>>(noteBase(p));
export const saveNoteApi = (n: NoteInput & AdminPath) => send(noteBase(n), "POST", n);
export const updateNoteApi = (n: NoteInput & AdminPath) =>
  send(`${noteBase(n)}/${n.id}`, "PATCH", n);
export const deleteNoteApi = (item: AdminPath & { id: string }) =>
  send(`${noteBase(item)}/${item.id}`, "DELETE");

// ---------- Questions (hierarchical admin API) ----------
const qBase = (kind: QuestionKind, p: AdminPath) =>
  `/api/admin/${p.classId}/${p.subjectId}/${p.chapterId}/${
    kind === "mcq" ? "mcqs" : kind === "important" ? "important" : kind === "model" ? "model" : "past"
  }`;

export const fetchAdminQuestions = (kind: QuestionKind, p: AdminPath) =>
  request<ListResult<Question>>(qBase(kind, p));
export const saveMcqApi = (q: QuestionInput & AdminPath) => send(qBase("mcq", q), "POST", q);
export const saveImportantApi = (q: QuestionInput & AdminPath) =>
  send(qBase("important", q), "POST", q);
export const savePaperApi = (q: QuestionInput & AdminPath) =>
  send(qBase(q.kind, q), "POST", q);
export const updateQuestionApi = (q: QuestionInput & AdminPath) =>
  send(`${qBase(q.kind, q)}/${q.id}`, "PATCH", q);
export const deleteQuestionApi = (item: AdminPath & { id: string; kind: QuestionKind }) =>
  send(`${qBase(item.kind, item)}/${item.id}`, "DELETE");