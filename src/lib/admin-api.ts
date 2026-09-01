import type { Content } from "@/lib/types";

/* =========================================================
   Shared fetcher
========================================================= */

async function api<T = any>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    ...init,
  });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Request failed");
  return json;
}

/* =========================================================
   Read
========================================================= */

export async function fetchContent(): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>("/api/content");
  return res.content;
}

/* =========================================================
   Classes
========================================================= */

export async function createClass(id: string, name: string, description?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>("/api/classes", {
    method: "POST",
    body: JSON.stringify({ id, name, description }),
  });
  return res.content;
}

export async function updateClass(id: string, name: string, description?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/classes/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ name, description }),
  });
  return res.content;
}

export async function deleteClass(id: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/classes/${id}`, {
    method: "DELETE",
  });
  return res.content;
}

/* =========================================================
   Streams
========================================================= */

export async function createStream(classId: string, id: string, name: string, description?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/classes/${classId}/streams`, {
    method: "POST",
    body: JSON.stringify({ id, name, description }),
  });
  return res.content;
}

export async function updateStream(classId: string, id: string, name: string, description?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/streams/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ classId, name, description }),
  });
  return res.content;
}

export async function deleteStream(id: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/streams/${id}`, {
    method: "DELETE",
  });
  return res.content;
}

/* =========================================================
   Subjects
========================================================= */

export async function createSubject(classId: string, id: string, name: string, description?: string, streamId?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/classes/${classId}/subjects`, {
    method: "POST",
    body: JSON.stringify({ id, name, description, streamId }),
  });
  return res.content;
}

export async function updateSubject(classId: string, id: string, name: string, description?: string, streamId?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/subjects/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ classId, name, description, streamId }),
  });
  return res.content;
}

export async function deleteSubject(id: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/subjects/${id}`, {
    method: "DELETE",
  });
  return res.content;
}

/* =========================================================
   Chapters
========================================================= */

export async function createChapter(subjectId: string, id: string, name: string, description?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/subjects/${subjectId}/chapters`, {
    method: "POST",
    body: JSON.stringify({ id, name, description }),
  });
  return res.content;
}

export async function updateChapter(subjectId: string, id: string, name: string, description?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/chapters/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ subjectId, name, description }),
  });
  return res.content;
}

export async function deleteChapter(id: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/chapters/${id}`, {
    method: "DELETE",
  });
  return res.content;
}

/* =========================================================
   Notes
========================================================= */

export async function createNote(chapterId: string, id: string, title: string, content: string, published = true, kind = "text", driveUrl?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/chapters/${chapterId}/notes`, {
    method: "POST",
    body: JSON.stringify({ id, chapterId, title, kind, content, published, driveUrl }),
  });
  return res.content;
}

export async function updateNote(id: string, chapterId: string, title: string, content: string, published?: boolean, kind = "text", driveUrl?: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/notes/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ id, chapterId, title, kind, content, published, driveUrl }),
  });
  return res.content;
}

export async function deleteNote(id: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/notes/${id}`, {
    method: "DELETE",
  });
  return res.content;
}

/* =========================================================
   Questions
========================================================= */

export type QuestionKind = "mcq" | "important" | "model" | "past";

const QUESTION_ENDPOINT: Record<QuestionKind, string> = {
  mcq: "mcqs",
  important: "important",
  model: "model-questions",
  past: "model-questions",
};

export async function createQuestion(chapterId: string, id: string, prompt: string, kind: QuestionKind = "mcq", extra?: { options?: { key: string; text: string }[]; answer?: string; explanation?: string; title?: string; marks?: number; year?: string; tags?: string[] }): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/chapters/${chapterId}/${QUESTION_ENDPOINT[kind]}`, {
    method: "POST",
    body: JSON.stringify({
      id,
      chapterId,
      kind,
      prompt,
      tags: [],
      ...extra,
      ...(kind === "past" || kind === "model" ? { title: extra?.title || prompt } : {}),
    }),
  });
  return res.content;
}

export async function deleteQuestion(id: string): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/questions/${id}`, {
    method: "DELETE",
  });
  return res.content;
}

export async function updateQuestion(id: string, chapterId: string, prompt: string, kind: QuestionKind = "mcq", extra?: { options?: { key: string; text: string }[]; answer?: string; explanation?: string; title?: string; marks?: number; year?: string; tags?: string[] }): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>(`/api/questions/${id}`, {
    method: "PATCH",
    body: JSON.stringify({
      id,
      chapterId,
      kind,
      prompt,
      tags: [],
      ...extra,
    }),
  });
  return res.content;
}

/* =========================================================
   Reorder
========================================================= */

export async function reorderItem(table: string, id: string, position: number): Promise<Content> {
  const res = await api<{ ok: boolean; content: Content }>("/api/reorder", {
    method: "PATCH",
    body: JSON.stringify({ table, id, position }),
  });
  return res.content;
}

/* =========================================================
   Bulk Import
========================================================= */

export interface ImportQuestion {
  prompt: string;
  kind?: QuestionKind;
  explanation?: string;
  marks?: number;
  year?: string;
  tags?: string[];
  options?: { key: string; text: string }[];
  answer?: string;
  title?: string;
}

export interface ImportResult {
  ok: boolean;
  content: Content;
  summary: {
    total: number;
    success: number;
    errors: number;
    results: { ok: boolean; prompt: string; error?: string }[];
  };
}

export async function bulkImport(chapterId: string, questions: ImportQuestion[], kind?: QuestionKind): Promise<ImportResult> {
  const res = await api<ImportResult>(`/api/chapters/${chapterId}/import`, {
    method: "POST",
    body: JSON.stringify({ questions, kind }),
  });
  return res;
}
