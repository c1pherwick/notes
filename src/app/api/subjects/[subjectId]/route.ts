import { deleteSubject, saveSubject } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ subjectId: string }> },
) {
  const { subjectId } = await params;
  const body = await readBody<{ classId?: string; streamId?: string; name?: string; description?: string }>(req);
  if (!body.name?.trim() || !body.classId) {
    return json({ ok: false, error: "Subject name and class id are required." }, 400);
  }
  return respond(
    await saveSubject({
      id: subjectId,
      classId: body.classId,
      streamId: body.streamId?.trim() || undefined,
      name: body.name.trim(),
      description: body.description?.trim() || undefined,
    }),
  );
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ subjectId: string }> },
) {
  const { subjectId } = await params;
  return respond(await deleteSubject(subjectId));
}