import { NextResponse } from "next/server";
import { assertAdmin } from "@/lib/auth";
import { hasDb, query } from "@/lib/db";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  class_level: string;
  message: string;
  created_at: number;
}

export async function GET() {
  try {
    await assertAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!hasDb()) {
    return NextResponse.json({ messages: [] });
  }

  try {
    const { rows } = await query<ContactMessage>(
      "SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 100",
    );
    return NextResponse.json({ messages: rows });
  } catch (e) {
    console.error("Failed to fetch contact messages:", e);
    return NextResponse.json({ messages: [] });
  }
}

export async function DELETE(request: Request) {
  try {
    await assertAdmin();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!hasDb()) {
    return NextResponse.json({ ok: true });
  }

  try {
    const url = new URL(request.url);
    const id = url.searchParams.get("id");
    if (id) {
      await query("DELETE FROM contact_messages WHERE id = $1", [id]);
    } else {
      await query("DELETE FROM contact_messages");
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Failed to delete contact messages:", e);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
