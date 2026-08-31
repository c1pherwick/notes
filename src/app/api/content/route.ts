import { readContent, resetContent } from "@/lib/data";
import { respond } from "@/app/api/_helpers";

export const dynamic = "force-dynamic";

export async function GET() {
  return respond(await readContent());
}

export async function DELETE() {
  return respond(await resetContent());
}