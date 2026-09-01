"use server";

import { cookies } from "next/headers";
import { COOKIE_NAME, adminPassword, assertAdmin, createAdminToken } from "@/lib/auth";
import { hasDb, query } from "@/lib/db";
import { uid } from "@/lib/utils";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function loginAction(password: string): Promise<{ ok: boolean; error?: string }> {
  if (!password || password !== adminPassword()) {
    return { ok: false, error: "Incorrect admin password." };
  }
  const store = await cookies();
  store.set(COOKIE_NAME, createAdminToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return { ok: true };
}

export async function logoutAction(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export type ContactResult =
  | { ok: true }
  | { ok: false; error: string };

export async function submitContactMessage(formData: {
  name: string;
  email?: string;
  classLevel?: string;
  message: string;
}): Promise<ContactResult> {
  const name = formData.name.trim();
  const message = formData.message.trim();

  if (!name) return { ok: false, error: "Name is required." };
  if (!message) return { ok: false, error: "Message is required." };
  if (name.length > 200) return { ok: false, error: "Name is too long." };
  if (message.length > 5000) return { ok: false, error: "Message is too long." };

  // Rate limiting: max 5 messages per minute per IP
  try {
    const { headers } = await import("next/headers");
    const h = await headers();
    const ip = getClientIp(h);
    const limit = checkRateLimit(`contact:${ip}`, 5, 60 * 1000);
    if (!limit.allowed) {
      return { ok: false, error: `Too many messages. Please wait ${limit.retryAfter} seconds before trying again.` };
    }
  } catch {
    // If headers() fails (e.g. in some edge cases), skip rate limiting
  }

  if (!hasDb()) {
    // Graceful fallback: log to console when no database is configured
    console.log("[Contact Form]", { name, email: formData.email, classLevel: formData.classLevel, message, timestamp: new Date().toISOString() });
    return { ok: true };
  }

  try {
    const id = uid();
    await query(
      `INSERT INTO contact_messages (id, name, email, class_level, message, created_at)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [id, name, (formData.email ?? "").trim(), (formData.classLevel ?? "").trim(), message, Date.now()],
    );

    return { ok: true };
  } catch (e) {
    console.error("Failed to save contact message:", e);
    return { ok: false, error: "Something went wrong. Please try again later." };
  }
}

export { assertAdmin };

// ── Analytics Server Action ──
export async function logAnalyticsEvent(eventName: string, pagePath: string, eventData?: Record<string, unknown>) {
  if (!hasDb()) return;
  try {
    await query(
      `INSERT INTO analytics_events (id, event_name, page_path, event_data, created_at) VALUES ($1, $2, $3, $4, $5)`,
      [uid(), eventName, pagePath, JSON.stringify(eventData || {}), Date.now()],
    );
  } catch (err) {
    console.error("Analytics log error:", err);
  }
}