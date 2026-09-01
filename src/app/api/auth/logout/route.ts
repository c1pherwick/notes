import { NextResponse } from "next/server";
import { logoutAction } from "@/app/actions";

export const dynamic = "force-dynamic";

export async function POST() {
  await logoutAction();
  return NextResponse.json({ ok: true });
}
