export interface ClassRoom {
  id: string;
  name: string;
  description?: string;
  createdAt: number;
  position?: number;
}

/** A stream (e.g. "Science", "Commerce", "Arts") groups subjects inside a class. */
export interface Stream {
  id: string;
  classId: string;
  name: string;
  description?: string;
  createdAt: number;
  position?: number;
}

export interface Subject {
  id: string;
  classId: string;
  streamId?: string;
  name: string;
  description?: string;
  createdAt: number;
  position?: number;
}

export interface Chapter {
  id: string;
  subjectId: string;
  name: string;
  description?: string;
  createdAt: number;
  position?: number;
}

/** A category groups notes / content inside a chapter (e.g. "Short Questions", "Formulas"). */
export interface Category {
  id: string;
  chapterId: string;
  name: string;
  createdAt: number;
  position?: number;
}

export type NoteKind = "text" | "drive" | "both";

export interface Note {
  id: string;
  chapterId: string;
  categoryId?: string;
  title: string;
  kind: NoteKind;
  /** Text body, used for "text" and "both" notes. Legacy drive notes may store the link here. */
  content: string;
  /** Google Drive share URL for "drive" / "both" notes. */
  driveUrl?: string;
  /** Whether the note is visible on the public site. Defaults to published when absent. */
  published?: boolean;
  /** Display order within the chapter (DB-backed). */
  position?: number;
  createdAt: number;
  updatedAt: number;
}

/** Notes without an explicit status are treated as published (legacy data). */
export function isPublished(note: Note): boolean {
  return note.published !== false;
}

export type QuestionKind = "mcq" | "model" | "past" | "important";

export interface McqOption {
  key: string;
  text: string;
}

export interface Question {
  id: string;
  chapterId: string;
  categoryId?: string;
  kind: QuestionKind;
  title?: string;
  prompt: string;
  /** MCQ only */
  options?: McqOption[];
  /** MCQ only: key of the correct option */
  answer?: string;
  explanation?: string;
  /** Marks, year / source labels */
  marks?: number;
  year?: string;
  paper?: string;
  /** Paper / question attached as a Google Drive file (used by model & past papers). */
  driveUrl?: string;
  /** Free-form tags, e.g. "Model Question", "Board Exam 2080" */
  tags: string[];
  /** Display order within the chapter+kind group (DB-backed). */
  position?: number;
  createdAt: number;
}

/** Body for creating / updating a question via the admin APIs. */
export interface QuestionInput {
  id: string;
  chapterId: string;
  categoryId?: string;
  kind: QuestionKind;
  title?: string;
  prompt: string;
  options?: McqOption[];
  answer?: string;
  explanation?: string;
  marks?: number;
  year?: string;
  paper?: string;
  driveUrl?: string;
  tags: string[];
}

/** Body for creating / updating a note via the admin APIs. */
export interface NoteInput {
  id: string;
  chapterId: string;
  categoryId?: string;
  title: string;
  kind: NoteKind;
  content: string;
  driveUrl?: string;
  published?: boolean;
}

export function isModel(question: Question) {
  return (
    question.kind === "model" ||
    question.tags.some((t) => t.toLowerCase().includes("model"))
  );
}

export interface Content {
  classes: ClassRoom[];
  streams: Stream[];
  subjects: Subject[];
  chapters: Chapter[];
  categories: Category[];
  notes: Note[];
  questions: Question[];
}