import "server-only";
import dns from "node:dns";
import https from "node:https";
import { neon, neonConfig } from "@neondatabase/serverless";

const connectionString = process.env.DATABASE_URL;

export type DbRow = Record<string, unknown>;
export type QueryResult<T = DbRow> = { rows: T[]; rowCount: number | null };

type HeadersLike = Record<string, string> | [string, string][] | Headers;

function headersToObject(headers: HeadersLike | undefined): Record<string, string> {
  if (!headers) return {};
  if (headers instanceof Headers) {
    const out: Record<string, string> = {};
    headers.forEach((v, k) => (out[k] = v));
    return out;
  }
  if (Array.isArray(headers)) {
    return Object.fromEntries(headers);
  }
  return { ...(headers as Record<string, string>) };
}

// The Neon host is reached over HTTPS (port 443). In some environments (e.g.
// sandboxes) undici/fetch picks the unreachable IPv6 address first and hangs,
// while plain TCP 5432 is blocked entirely. Forcing IPv4 and routing queries
// through the native https client keeps things fast and reliable.
neonConfig.fetchFunction = (input: string | { url: string }, init: RequestInit = {}) =>
  new Promise((resolve, reject) => {
    const u = new URL(typeof input === "string" ? input : input.url);
    dns.resolve4(u.hostname, (err, addrs) => {
      if (err) return reject(err);
      const req = https.request(
        {
          host: addrs[0],
          port: 443,
          path: u.pathname + u.search,
          method: init.method || "GET",
          headers: { ...headersToObject(init.headers), Host: u.hostname },
          servername: u.hostname,
          rejectUnauthorized: false,
          timeout: 20000,
        },
        (res) => {
          const chunks: Buffer[] = [];
          res.on("data", (c) => chunks.push(c));
          res.on("end", () => {
            const body = Buffer.concat(chunks);
            const raw = res.headers as Record<string, string | string[] | undefined>;
            resolve({
              ok: (res.statusCode ?? 500) >= 200 && (res.statusCode ?? 500) < 300,
              status: res.statusCode ?? 500,
              statusText: res.statusMessage ?? "",
              headers: {
                get: (k: string) => {
                  const v = raw[k.toLowerCase()];
                  return Array.isArray(v) ? v.join(", ") : (v ?? null);
                },
              },
              arrayBuffer: async () =>
                body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength),
              text: async () => body.toString("utf8"),
              json: async () => JSON.parse(body.toString("utf8")),
            });
          });
        },
      );
      req.on("error", reject);
      req.on("timeout", () => req.destroy(new Error("database request timed out")));
      if (init.body) req.write(init.body as string | Buffer);
      req.end();
    });
  });

interface SqlApi {
  query: (q: string, params?: unknown[]) => Promise<unknown[]>;
  (q: TemplateStringsArray, ...p: unknown[]): Promise<unknown[]>;
}

let _sql: SqlApi | null = null;

export function hasDb(): boolean {
  return Boolean(connectionString);
}

function sql(): SqlApi {
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Configure a Neon Postgres connection string.",
    );
  }
  if (!_sql) _sql = neon(connectionString) as unknown as SqlApi;
  return _sql;
}

export async function query<T = DbRow>(
  text: string,
  params: unknown[] = [],
): Promise<QueryResult<T>> {
  const rows = (await sql().query(text, params)) as T[];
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
    if (statement.trim()) await sql().query(statement);
  }
}
export const DDL = `
CREATE TABLE IF NOT EXISTS classes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS streams (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS subjects (
  id TEXT PRIMARY KEY,
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  stream_id TEXT REFERENCES streams(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS chapters (
  id TEXT PRIMARY KEY,
  subject_id TEXT NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  created_at BIGINT NOT NULL
);
CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  chapter_id TEXT NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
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
  created_at BIGINT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_subjects_class ON subjects(class_id);
CREATE INDEX IF NOT EXISTS idx_streams_class ON streams(class_id);
CREATE INDEX IF NOT EXISTS idx_chapters_subject ON chapters(subject_id);
CREATE INDEX IF NOT EXISTS idx_notes_chapter ON notes(chapter_id);
CREATE INDEX IF NOT EXISTS idx_questions_chapter ON questions(chapter_id);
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
  await sql().query(`ALTER TABLE subjects ADD COLUMN IF NOT EXISTS stream_id TEXT REFERENCES streams(id) ON DELETE SET NULL;`);
  await sql().query(`ALTER TABLE streams ADD COLUMN IF NOT EXISTS description TEXT DEFAULT '';`);
  await sql().query(
    `INSERT INTO streams (id, class_id, name, description, created_at)
     SELECT 'stream-' || c.id, c.id, 'General', 'Default stream', ${Date.now()}
     FROM classes c
     WHERE EXISTS (SELECT 1 FROM subjects s WHERE s.class_id = c.id AND (s.stream_id IS NULL OR s.stream_id = ''))
     ON CONFLICT (id) DO NOTHING;`,
  );
  await sql().query(
    `UPDATE subjects s
     SET stream_id = 'stream-' || s.class_id
     WHERE s.stream_id IS NULL OR s.stream_id = '';`,
  );
}
