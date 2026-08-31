import { patchQuestion, deleteQuestionRoute } from "@/app/api/admin/_admin";

export const dynamic = "force-dynamic";

export const PATCH = patchQuestion("past");
export const DELETE = deleteQuestionRoute;