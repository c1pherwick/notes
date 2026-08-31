import { readContent, saveQuestion } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";
import type { QuestionInput, QuestionKind } from "@/lib/types";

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
  if (!body.id) {
    return json({ ok: false, error: "Question id is required." }, 400);
  }
  const kind: QuestionKind = body.kind === "past" || body.kind === "model" ? body.kind : "model";
  return respond(
    await saveQuestion({
      ...(body as QuestionInput),
      id: body.id,
      chapterId,
      kind,
    }),
  );
}