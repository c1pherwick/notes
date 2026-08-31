import { readContent, saveChapter } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function GET() {
  return respond(await readContent());
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ subjectId: string }> },
) {
  const { subjectId } = await params;
  const body = await readBody<{ id?: string; name?: string; description?: string }>(req);
  if (!body.id || !body.name?.trim()) {
    return json({ ok: false, error: "Chapter id and name are required." }, 400);
  }
  return respond(
    await saveChapter({
      id: body.id,
      subjectId,
      name: body.name.trim(),
      description: body.description?.trim() || undefined,
    }),
  );
}