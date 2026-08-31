import { readContent, saveQuestion } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";
import type { QuestionInput } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  return respond(await readContent());
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ chapterId: string }> },
) {
  const { chapterId } = await params;
  const body = await readBody<QuestionInput>(req);
  if (!body.id || !body.prompt?.trim()) {
    return json({ ok: false, error: "Question id and prompt are required." }, 400);
  }
  return respond(
    await saveQuestion({
      ...(body as QuestionInput),
      id: body.id,
      chapterId,
      kind: "important",
    }),
  );
}