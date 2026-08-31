import { listNotes, postNote } from "@/app/api/admin/_admin";

export const dynamic = "force-dynamic";

export const GET = listNotes;
export const POST = postNote;