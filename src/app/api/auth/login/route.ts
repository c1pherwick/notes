import { NextResponse } from "next/server";
import { loginAction } from "@/app/actions";
import { createAdminToken, COOKIE_NAME } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const password = body.password ?? "";
    const result = await loginAction(password);
    if (result.ok) {
      const res = NextResponse.json({ ok: true });
      res.cookies.set(COOKIE_NAME, createAdminToken(), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
      return res;
    }
    return NextResponse.json({ ok: false, error: result.error }, { status: 401 });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "Login failed." }, { status: 500 });
  }
}
