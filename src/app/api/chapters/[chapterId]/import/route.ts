import { readContent, saveQuestion } from "@/lib/data";
import { json, readBody, respond } from "@/app/api/_helpers";
import type { QuestionKind } from "@/lib/types";

export const dynamic = "force-dynamic";

interface ImportQuestion {
  prompt: string;
  kind?: QuestionKind;
  explanation?: string;
  marks?: number;
  year?: string;
  tags?: string[];
  options?: { key: string; text: string }[];
  answer?: string;
  title?: string;
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ chapterId: string }> },
) {
  const { chapterId } = await params;
  const body = await readBody<{ questions: ImportQuestion[]; kind?: QuestionKind }>(req);

  if (!body.questions || !Array.isArray(body.questions) || body.questions.length === 0) {
    return json({ ok: false, error: "Provide a non-empty questions array." }, 400);
  }

  if (body.questions.length > 100) {
    return json({ ok: false, error: "Maximum 100 questions per import." }, 400);
  }

  const defaultKind = body.kind || "mcq";
  const results: { ok: boolean; prompt: string; error?: string }[] = [];
  let successCount = 0;
  let errorCount = 0;

  for (const q of body.questions) {
    const prompt = q.prompt?.trim();
    if (!prompt) {
      results.push({ ok: false, prompt: q.prompt || "(empty)", error: "Prompt is required" });
      errorCount++;
      continue;
    }

    const kind = q.kind || defaultKind;
    const id = `bulk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    try {
      const res = await saveQuestion({
        id,
        chapterId,
        kind,
        prompt,
        explanation: q.explanation || undefined,
        marks: q.marks,
        year: q.year,
        tags: q.tags || [],
        options: q.options,
        answer: q.answer,
        title: q.title || prompt,
      });

      if (res.ok) {
        results.push({ ok: true, prompt });
        successCount++;
      } else {
        results.push({ ok: false, prompt, error: res.error });
        errorCount++;
      }
    } catch (e) {
      results.push({ ok: false, prompt, error: e instanceof Error ? e.message : "Unknown error" });
      errorCount++;
    }
  }

  // Fetch fresh content after all inserts
  const content = await readContent();
  if (!content.ok) {
    return json({ ok: false, error: "Import partially succeeded but failed to fetch updated content." }, 500);
  }

  return json({
    ok: true,
    content: content.content,
    summary: {
      total: body.questions.length,
      success: successCount,
      errors: errorCount,
      results,
    },
  });
}
