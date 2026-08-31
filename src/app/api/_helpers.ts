import { NextResponse } from "next/server";
import type { ActionResult } from "@/lib/data";

export const dynamic = "force-dynamic";

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export async function readBody<T>(req: Request): Promise<Partial<T>> {
  try {
    return (await req.json()) as Partial<T>;
  } catch {
    return {};
  }
}

export function respond(res: ActionResult) {
  if (res.ok) return json(res);
  const unauthorized = res.error?.toLowerCase().includes("unauthorized");
  return json(res, unauthorized ? 401 : 500);
}