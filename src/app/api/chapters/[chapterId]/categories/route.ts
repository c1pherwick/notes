import { readContent, saveCategory } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function GET() {
  return respond(await readContent());
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ chapterId: string }> },
) {
  const { chapterId } = await params;
  const body = await readBody<{ id?: string; name?: string }>(req);
  if (!body.id || !body.name?.trim()) {
    return json({ ok: false, error: "Category id and name are required." }, 400);
  }
  return respond(
    await saveCategory({ id: body.id, chapterId, name: body.name.trim() }),
  );
}