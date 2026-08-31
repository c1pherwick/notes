import { readContent, saveStream } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function GET() {
  return respond(await readContent());
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ classId: string }> },
) {
  const { classId } = await params;
  const body = await readBody<{ id?: string; name?: string; description?: string }>(req);
  if (!body.id || !body.name?.trim()) {
    return json({ ok: false, error: "Stream id and name are required." }, 400);
  }
  return respond(
    await saveStream({
      id: body.id,
      classId,
      name: body.name.trim(),
      description: body.description?.trim() || undefined,
    }),
  );
}
