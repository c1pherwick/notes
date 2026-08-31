import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "neb_admin";
const TOKEN_TTL = 7 * 24 * 3600_000;

export function adminPassword(): string {
  return process.env.ADMIN_PASSWORD || "admin123";
}

function secret(): string {
  return createHmac("sha256", adminPassword())
    .update("neb-notes-admin-token")
    .digest("hex");
}

function sign(payload: string): string {
  return `${payload}.${createHmac("sha256", secret())
    .update(payload)
    .digest("base64url")}`;
}

function verify(token: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expected = createHmac("sha256", secret())
    .update(payload)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    );
    return typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function createAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({ exp: Date.now() + TOKEN_TTL, v: 1 }),
  ).toString("base64url");
  return sign(payload);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  return token ? verify(token) : false;
}

export async function assertAdmin(): Promise<void> {
  if (!(await isAdmin())) {
    throw new Error("Unauthorized: admin login required.");
  }
}

export { COOKIE_NAME };