import { deleteNote, saveNote } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";
import type { NoteInput } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ noteId: string }> },
) {
  const { noteId } = await params;
  const body = await readBody<NoteInput>(req);
  if (!body.title?.trim()) {
    return json({ ok: false, error: "Note title is required." }, 400);
  }
  if (!body.chapterId) {
    return json({ ok: false, error: "Note chapterId is required." }, 400);
  }
  return respond(
    await saveNote({
      id: noteId,
      chapterId: body.chapterId,
      categoryId: body.categoryId || undefined,
      title: body.title.trim(),
      kind: body.kind ?? "text",
      content: body.content ?? "",
      driveUrl: body.driveUrl || undefined,
      published: body.published,
    }),
  );
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ noteId: string }> },
) {
  const { noteId } = await params;
  return respond(await deleteNote(noteId));
}