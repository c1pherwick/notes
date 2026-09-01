import { NextRequest, NextResponse } from "next/server";
import { reorderItem } from "@/lib/data";

const TABLES: Record<string, string> = {
  classes: "classes",
  streams: "streams",
  subjects: "subjects",
  chapters: "chapters",
  notes: "notes",
  questions: "questions",
};

export async function PATCH(req: NextRequest) {
  try {
    const { table, id, position } = await req.json();
    if (!table || !id || typeof position !== "number" || !TABLES[table]) {
      return NextResponse.json({ ok: false, error: "Invalid params" }, { status: 400 });
    }
    const result = await reorderItem(TABLES[table], id, position);
    if (!result.ok) {
      return NextResponse.json({ ok: false, error: result.error }, { status: 401 });
    }
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : "Reorder failed" }, { status: 500 });
  }
}