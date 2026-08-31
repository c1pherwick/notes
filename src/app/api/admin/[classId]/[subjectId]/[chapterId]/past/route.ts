import { listQuestions, postQuestion } from "@/app/api/admin/_admin";

export const dynamic = "force-dynamic";

export const GET = listQuestions("past");
export const POST = postQuestion("past");