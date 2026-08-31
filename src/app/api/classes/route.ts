import { readContent, saveClass } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";
import type { ClassRoom } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  return respond(await readContent());
}

export async function POST(req: Request) {
  const body = await readBody<Pick<ClassRoom, "id" | "name" | "description">>(req);
  if (!body.id || !body.name?.trim()) {
    return json({ ok: false, error: "Class id and name are required." }, 400);
  }
  return respond(
    await saveClass({ id: body.id, name: body.name.trim(), description: body.description?.trim() || undefined }),
  );
}