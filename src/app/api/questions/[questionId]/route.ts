import { deleteQuestion, saveQuestion } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";
import type { QuestionInput } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ questionId: string }> },
) {
  const { questionId } = await params;
  const body = await readBody<QuestionInput>(req);
  if (!body.chapterId) {
    return json({ ok: false, error: "Question chapter id is required." }, 400);
  }
  return respond(
    await saveQuestion({
      ...(body as QuestionInput),
      id: questionId,
      chapterId: body.chapterId,
    }),
  );
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ questionId: string }> },
) {
  const { questionId } = await params;
  return respond(await deleteQuestion(questionId));
}