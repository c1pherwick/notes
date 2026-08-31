import { deleteChapter, saveChapter } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ chapterId: string }> },
) {
  const { chapterId } = await params;
  const body = await readBody<{ subjectId?: string; name?: string; description?: string }>(req);
  if (!body.name?.trim() || !body.subjectId) {
    return json({ ok: false, error: "Chapter name and subject id are required." }, 400);
  }
  return respond(
    await saveChapter({
      id: chapterId,
      subjectId: body.subjectId,
      name: body.name.trim(),
      description: body.description?.trim() || undefined,
    }),
  );
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ chapterId: string }> },
) {
  const { chapterId } = await params;
  return respond(await deleteChapter(chapterId));
}