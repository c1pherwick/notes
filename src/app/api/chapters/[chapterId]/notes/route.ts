import { readContent, saveNote } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";
import type { NoteInput } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  return respond(await readContent());
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ chapterId: string }> },
) {
  const { chapterId } = await params;
  const body = await readBody<NoteInput>(req);
  if (!body.id || !body.title?.trim()) {
    return json({ ok: false, error: "Note id and title are required." }, 400);
  }
  return respond(
    await saveNote({
      id: body.id,
      chapterId,
      categoryId: body.categoryId || undefined,
      title: body.title.trim(),
      kind: body.kind ?? "text",
      content: body.content ?? "",
      driveUrl: body.driveUrl || undefined,
      published: body.published,
    }),
  );
}