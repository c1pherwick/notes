import "server-only";
import https from "node:https";
import { URL } from "node:url";

const connectionString = process.env.DATABASE_URL;

export type DbRow = Record<string, unknown>;
export type QueryResult<T = DbRow> = { rows: T[]; rowCount: number | null };

// Neon SQL HTTP API — direct HTTPS with forced IPv4.
// Much faster than the neon serverless driver in environments where
// Node's undici/fetch has IPv6 connectivity issues.
export function neonHttp(query: string, params: unknown[] = [], retries = 3): Promise<any[]> {
  if (!connectionString) {
    throw new Error("DATABASE_URL is not set.");
  }

  const connUrl = new URL(connectionString);
  const host = connUrl.hostname;
  const body = JSON.stringify({ query, params });

  return new Promise<any[]>((resolve, reject) => {
    const attempt = (remaining: number) => {
      const req = https.request(
        {
          hostname: host,
          port: 443,
          path: "/sql",
          method: "POST",
          family: 4,
          timeout: 15000,
          headers: {
            "Content-Type": "application/json",
            "Neon-Connection-String": connectionString,
            "Content-Length": Buffer.byteLength(body),
          },
        },
        (res) => {
          const chunks: Buffer[] = [];
          res.on("data", (c: Buffer) => chunks.push(c));
          res.on("end", () => {
            const raw = Buffer.concat(chunks).toString("utf8");
            try {
              const parsed = JSON.parse(raw);
              if (parsed.message) {
                reject(new Error(`Neon error: ${parsed.message}`));
              } else {
                resolve(parsed.rows || []);
              }
            } catch {
              reject(new Error(`Failed to parse Neon response: ${raw.substring(0, 200)}`));
            }
          });
        },
      );
      req.on("error", (err) => {
        if (remaining > 1) {
          // Retry after delay — handles cold starts
          setTimeout(() => attempt(remaining - 1), 1500 * (4 - remaining));
        } else {
          reject(err);
        }
      });
      req.on("timeout", () => {
        req.destroy();
        if (remaining > 1) {
          setTimeout(() => attempt(remaining - 1), 2000 * (4 - remaining));
        } else {
          reject(new Error("Database connection timed out. The database may be waking up from sleep — try again in a few seconds."));
        }
      });
      req.write(body);
      req.end();
    };
    attempt(retries);
  });
}

export function hasDb(): boolean {
  return Boolean(connectionString);
}

export async function query<T = DbRow>(
  text: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  const rows = (await neonHttp(text, params)) as T[];
  return { rows, rowCount: rows.length };
}

export async function queryOne<T = DbRow>(
  text: string,
  params: unknown[] = [],
): Promise<T | null> {
  const { rows } = await query<T>(text, params);
  return rows[0] ?? null;
}

async function runDdl(statements: string[]): Promise<void> {
  for (const statement of statements) {
    if (statement.trim()) await neonHttp(statement);
  }
}

export const DDL = `
CREATE TABLE IF NOT EXISTS classes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS streams (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS subjects (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  stream_id TEXT REFERENCES streams(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS chapters (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  position INTEGER NOT NULL DEFAULT 0,
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0,
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'text',
  content TEXT NOT NULL DEFAULT '',
  drive_url TEXT,
  published BOOLEAN NOT NULL DEFAULT TRUE,
  position INTEGER NOT NULL DEFAULT 0,
  created_at BIGINT NOT NULL,
  updated_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS questions (
  id TEXT PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
  kind TEXT NOT NULL,
  title TEXT,
  prompt TEXT NOT NULL,
  options JSONB,
  answer TEXT,
  explanation TEXT,
  marks NUMERIC,
  year TEXT,
  paper TEXT,
  drive_url TEXT,
  tags JSONB NOT NULL DEFAULT '[]',
  position INTEGER NOT NULL DEFAULT 0,
  created_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_subjects_class ON subjects(class_id);
CREATE INDEX IF NOT EXISTS idx_streams_class ON streams(class_id);
CREATE INDEX IF NOT EXISTS idx_chapters_subject ON chapters(subject_id);
CREATE INDEX IF NOT EXISTS idx_notes_chapter ON notes(chapter_id);
CREATE INDEX IF NOT EXISTS idx_questions_chapter ON questions(chapter_id);
CREATE TABLE IF NOT EXISTS contact_messages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT DEFAULT '',
  class_level TEXT DEFAULT '',
  message TEXT NOT NULL,
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS analytics_events (
  id TEXT PRIMARY KEY,
  event_name TEXT NOT NULL,
  page_path TEXT NOT NULL,
  event_data JSONB DEFAULT '{}',
  ip_hash TEXT DEFAULT '',
  user_agent TEXT DEFAULT '',
  created_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_analytics_event_name ON analytics_events(event_name);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics_events(created_at);
CREATE INDEX IF NOT EXISTS idx_analytics_page_path ON analytics_events(page_path);
`;

let _ensure: Promise<void> | null = null;

export function ensureSchema(): Promise<void> {
  if (!_ensure) {
    _ensure = runDdl(DDL.split(";").filter((s) => s.trim()))
      .then(() => runMigration())
      .then(() => undefined);
  }
  return _ensure;
}

async function runMigration(): Promise<void> {
  await neonHttp(`CREATE TABLE IF NOT EXISTS analytics_events (id TEXT PRIMARY KEY, event_name TEXT NOT NULL, page_path TEXT NOT NULL, event_data JSONB DEFAULT '{}', ip_hash TEXT DEFAULT '', user_agent TEXT DEFAULT '', created_at BIGINT NOT NULL);`).catch(() => {});
  await neonHttp(`CREATE INDEX IF NOT EXISTS idx_analytics_event_name ON analytics_events(event_name);`).catch(() => {});
  await neonHttp(`CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics_events(created_at);`).catch(() => {});
  await neonHttp(`ALTER TABLE subjects ADD COLUMN IF NOT EXISTS stream_id TEXT REFERENCES streams(id) ON DELETE SET NULL;`).catch(() => {});
  await neonHttp(`ALTER TABLE streams ADD COLUMN IF NOT EXISTS description TEXT DEFAULT '';`).catch(() => {});
  await neonHttp(`ALTER TABLE classes ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;`).catch(() => {});
  await neonHttp(`ALTER TABLE streams ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;`).catch(() => {});
  await neonHttp(`ALTER TABLE subjects ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;`).catch(() => {});
  await neonHttp(`ALTER TABLE chapters ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;`).catch(() => {});
  await neonHttp(`ALTER TABLE categories ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;`).catch(() => {});
  await neonHttp(`ALTER TABLE notes ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;`).catch(() => {});
  await neonHttp(`ALTER TABLE questions ADD COLUMN IF NOT EXISTS position INTEGER NOT NULL DEFAULT 0;`).catch(() => {});
}