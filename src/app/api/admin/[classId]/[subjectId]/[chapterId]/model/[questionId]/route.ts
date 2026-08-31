import { patchQuestion, deleteQuestionRoute } from "@/app/api/admin/_admin";

export const dynamic = "force-dynamic";

export const PATCH = patchQuestion("model");
export const DELETE = deleteQuestionRoute;