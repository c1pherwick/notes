"use server";

import { cookies } from "next/headers";
import { COOKIE_NAME, adminPassword, assertAdmin, createAdminToken } from "@/lib/auth";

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

export { assertAdmin };