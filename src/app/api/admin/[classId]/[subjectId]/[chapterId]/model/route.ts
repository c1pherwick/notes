import { listQuestions, postQuestion } from "@/app/api/admin/_admin";

export const dynamic = "force-dynamic";

export const GET = listQuestions("model");
export const POST = postQuestion("model");