import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const key = String(body?.key ?? "");
    const expected = process.env.ADMIN_DASHBOARD_KEY;

    if (expected && key !== expected) {
      return new Response("Invalid admin key", { status: 401 });
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set("admin_session", "1", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(`Login failed: ${message}`, { status: 500 });
  }
}
