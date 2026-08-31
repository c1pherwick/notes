import { deleteClass, saveClass } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function PATCH(req: Request, { params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const body = await readBody<{ name?: string; description?: string }>(req);
  if (!body.name?.trim()) {
    return json({ ok: false, error: "Class name is required." }, 400);
  }
  return respond(
    await saveClass({ id: classId, name: body.name.trim(), description: body.description?.trim() || undefined }),
  );
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  return respond(await deleteClass(classId));
}