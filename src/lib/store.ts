import "server-only";
import { ensureSchema, hasDb, query } from "@/lib/db";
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

export function emptyContent(): Content {
  return {
    classes: [],
    streams: [],
    subjects: [],
    chapters: [],
    categories: [],
    notes: [],
    questions: [],
  };
}

interface Row {
  [key: string]: unknown;
}

function rowToNote(r: Row): Note {
  return {
    id: r.id as string,
    chapterId: r.chapter_id as string,
    categoryId: (r.category_id as string | null) ?? undefined,
    title: r.title as string,
    kind: (r.kind as string) as Note["kind"],
    content: r.content as string,
    driveUrl: (r.drive_url as string | null) ?? undefined,
    published: Boolean(r.published),
    createdAt: Number(r.created_at),
    updatedAt: Number(r.updated_at),
  };
}

function rowToQuestion(r: Row): Question {
  return {
    id: r.id as string,
    chapterId: r.chapter_id as string,
    categoryId: (r.category_id as string | null) ?? undefined,
    kind: (r.kind as string) as Question["kind"],
    title: (r.title as string | null) ?? undefined,
    prompt: r.prompt as string,
    options: (r.options as Question["options"]) ?? undefined,
    answer: (r.answer as string | null) ?? undefined,
    explanation: (r.explanation as string | null) ?? undefined,
    marks:
      r.marks === null || r.marks === undefined ? undefined : Number(r.marks),
    year: (r.year as string | null) ?? undefined,
    paper: (r.paper as string | null) ?? undefined,
    driveUrl: (r.drive_url as string | null) ?? undefined,
    tags: (r.tags as string[]) ?? [],
    createdAt: Number(r.created_at),
  };
}

async function client(): Promise<void> {
  if (!hasDb()) {
    throw new Error(
      "DATABASE_URL is not set. Configure a Neon Postgres connection string.",
    );
  }
  await ensureSchema();
}

function toClass(r: Row): ClassRoom {
  return {
    id: r.id as string,
    name: r.name as string,
    description: (r.description as string) ?? "",
    createdAt: Number(r.created_at),
  };
}

function toStream(r: Row): Stream {
  return {
    id: r.id as string,
    classId: r.class_id as string,
    name: r.name as string,
    description: (r.description as string) ?? "",
    createdAt: Number(r.created_at),
  };
}

function toSubject(r: Row): Subject {
  return {
    id: r.id as string,
    classId: r.class_id as string,
    streamId: (r.stream_id as string | null) ?? undefined,
    name: r.name as string,
    description: (r.description as string) ?? "",
    createdAt: Number(r.created_at),
  };
}

function toChapter(r: Row): Chapter {
  return {
    id: r.id as string,
    subjectId: r.subject_id as string,
    name: r.name as string,
    description: (r.description as string) ?? "",
    createdAt: Number(r.created_at),
  };
}

function toCategory(r: Row): Category {
  return {
    id: r.id as string,
    chapterId: r.chapter_id as string,
    name: r.name as string,
    createdAt: Number(r.created_at),
  };
}

export async function getContent(): Promise<Content> {
  await client();
  const [classes, streams, subjects, chapters, categories, notes, questions] =
    await Promise.all([
      query<Row>("SELECT * FROM classes ORDER BY created_at, id"),
      query<Row>("SELECT * FROM streams ORDER BY created_at, id"),
      query<Row>("SELECT * FROM subjects ORDER BY created_at, id"),
      query<Row>("SELECT * FROM chapters ORDER BY created_at, id"),
      query<Row>("SELECT * FROM categories ORDER BY created_at, id"),
      query<Row>("SELECT * FROM notes ORDER BY created_at, id"),
      query<Row>("SELECT * FROM questions ORDER BY created_at, id"),
    ]);

  return {
    classes: classes.rows.map(toClass),
    streams: streams.rows.map(toStream),
    subjects: subjects.rows.map(toSubject),
    chapters: chapters.rows.map(toChapter),
    categories: categories.rows.map(toCategory),
    notes: notes.rows.map(rowToNote),
    questions: questions.rows.map(rowToQuestion),
  };
}

// `saveContent` is kept for API compatibility. Data is now written row-by-row.
export async function saveContent(): Promise<void> {
  return;
}

// ---------- Per-entity writes (used by data.ts) ----------

export async function upsertClass(
  cls: Pick<ClassRoom, "id" | "name" | "description"> & { createdAt: number },
): Promise<void> {
  await client();
  await query(
    `INSERT INTO classes (id, name, description, created_at)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description
     RETURNING id`,
    [cls.id, cls.name, cls.description ?? "", cls.createdAt],
  );
}

export async function deleteClass(classId: string): Promise<void> {
  await client();
  await query("DELETE FROM classes WHERE id = $1", [classId]);
}

export async function upsertStream(
  s: Pick<Stream, "id" | "classId" | "name" | "description"> & {
    createdAt: number;
  },
): Promise<void> {
  await client();
  await query(
    `INSERT INTO streams (id, class_id, name, description, created_at)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (id) DO UPDATE SET class_id = EXCLUDED.class_id, name = EXCLUDED.name, description = EXCLUDED.description
     RETURNING id`,
    [s.id, s.classId, s.name, s.description ?? "", s.createdAt],
  );
}

export async function deleteStream(streamId: string): Promise<void> {
  await client();
  await query("DELETE FROM streams WHERE id = $1", [streamId]);
}

export async function upsertSubject(
  s: Pick<Subject, "id" | "classId" | "streamId" | "name" | "description"> & {
    createdAt: number;
  },
): Promise<void> {
  await client();
  await query(
    `INSERT INTO subjects (id, class_id, stream_id, name, description, created_at)
     VALUES ($1, $2, $3, $4, $5, $6)
     ON CONFLICT (id) DO UPDATE SET class_id = EXCLUDED.class_id, stream_id = EXCLUDED.stream_id, name = EXCLUDED.name, description = EXCLUDED.description
     RETURNING id`,
    [s.id, s.classId, s.streamId ?? null, s.name, s.description ?? "", s.createdAt],
  );
}

export async function deleteSubject(subjectId: string): Promise<void> {
  await client();
  await query("DELETE FROM subjects WHERE id = $1", [subjectId]);
}

export async function upsertChapter(
  c: Pick<Chapter, "id" | "subjectId" | "name" | "description"> & {
    createdAt: number;
  },
): Promise<void> {
  await client();
  await query(
    `INSERT INTO chapters (id, subject_id, name, description, created_at)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (id) DO UPDATE SET subject_id = EXCLUDED.subject_id, name = EXCLUDED.name, description = EXCLUDED.description
     RETURNING id`,
    [c.id, c.subjectId, c.name, c.description ?? "", c.createdAt],
  );
}

export async function deleteChapter(chapterId: string): Promise<void> {
  await client();
  await query("DELETE FROM chapters WHERE id = $1", [chapterId]);
}

export async function upsertCategory(
  cat: Pick<Category, "id" | "chapterId" | "name"> & { createdAt: number },
): Promise<void> {
  await client();
  await query(
    `INSERT INTO categories (id, chapter_id, name, created_at)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (id) DO UPDATE SET chapter_id = EXCLUDED.chapter_id, name = EXCLUDED.name
     RETURNING id`,
    [cat.id, cat.chapterId, cat.name, cat.createdAt],
  );
}

export async function deleteCategory(categoryId: string): Promise<void> {
  await client();
  await query("DELETE FROM categories WHERE id = $1", [categoryId]);
}

export async function upsertNote(note: Note): Promise<void> {
  await client();
  await query(
    `INSERT INTO notes
       (id, chapter_id, category_id, title, kind, content, drive_url, published, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     ON CONFLICT (id) DO UPDATE SET
       chapter_id = EXCLUDED.chapter_id,
       category_id = EXCLUDED.category_id,
       title = EXCLUDED.title,
       kind = EXCLUDED.kind,
       content = EXCLUDED.content,
       drive_url = EXCLUDED.drive_url,
       published = EXCLUDED.published,
       updated_at = EXCLUDED.updated_at
     RETURNING id`,
    [
      note.id,
      note.chapterId,
      note.categoryId ?? null,
      note.title,
      note.kind,
      note.content,
      note.driveUrl ?? null,
      note.published ?? true,
      note.createdAt,
      note.updatedAt,
    ],
  );
}

export async function deleteNote(noteId: string): Promise<void> {
  await client();
  await query("DELETE FROM notes WHERE id = $1", [noteId]);
}

export async function deleteAll(): Promise<void> {
  await client();
  await query("DELETE FROM questions");
  await query("DELETE FROM notes");
  await query("DELETE FROM categories");
  await query("DELETE FROM chapters");
  await query("DELETE FROM subjects");
  await query("DELETE FROM streams");
  await query("DELETE FROM classes");
}

export async function upsertQuestion(q: Question): Promise<void> {
  await client();
  await query(
    `INSERT INTO questions
       (id, chapter_id, category_id, kind, title, prompt, options, answer, explanation, marks, year, paper, drive_url, tags, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
     ON CONFLICT (id) DO UPDATE SET
       chapter_id = EXCLUDED.chapter_id,
       category_id = EXCLUDED.category_id,
       kind = EXCLUDED.kind,
       title = EXCLUDED.title,
       prompt = EXCLUDED.prompt,
       options = EXCLUDED.options,
       answer = EXCLUDED.answer,
       explanation = EXCLUDED.explanation,
       marks = EXCLUDED.marks,
       year = EXCLUDED.year,
       paper = EXCLUDED.paper,
       drive_url = EXCLUDED.drive_url,
       tags = EXCLUDED.tags
     RETURNING id`,
    [
      q.id,
      q.chapterId,
      q.categoryId ?? null,
      q.kind,
      q.title ?? null,
      q.prompt,
      q.options ? JSON.stringify(q.options) : null,
      q.answer ?? null,
      q.explanation ?? null,
      q.marks ?? null,
      q.year ?? null,
      q.paper ?? null,
      q.driveUrl ?? null,
      JSON.stringify(q.tags ?? []),
      q.createdAt,
    ],
  );
}

export async function deleteQuestion(questionId: string): Promise<void> {
  await client();
  await query("DELETE FROM questions WHERE id = $1", [questionId]);
}
