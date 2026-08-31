import { deleteCategory, saveCategory } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ categoryId: string }> },
) {
  const { categoryId } = await params;
  const body = await readBody<{ chapterId?: string; name?: string }>(req);
  if (!body.name?.trim() || !body.chapterId) {
    return json({ ok: false, error: "Category name and chapter id are required." }, 400);
  }
  return respond(
    await saveCategory({ id: categoryId, chapterId: body.chapterId, name: body.name.trim() }),
  );
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ categoryId: string }> },
) {
  const { categoryId } = await params;
  return respond(await deleteCategory(categoryId));
}