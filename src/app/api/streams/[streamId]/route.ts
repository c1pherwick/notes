import { deleteStream, saveStream } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ streamId: string }> },
) {
  const { streamId } = await params;
  const body = await readBody<{ classId?: string; name?: string; description?: string }>(req);
  if (!body.name?.trim() || !body.classId) {
    return json({ ok: false, error: "Stream name and class id are required." }, 400);
  }
  return respond(
    await saveStream({
      id: streamId,
      classId: body.classId,
      name: body.name.trim(),
      description: body.description?.trim() || undefined,
    }),
  );
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ streamId: string }> },
) {
  const { streamId } = await params;
  return respond(await deleteStream(streamId));
}
