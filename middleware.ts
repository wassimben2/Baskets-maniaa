import { NextResponse } from "next/server";

export function middleware(req) {
  const hasAdminSession = req.cookies.get("admin_session")?.value === "1";
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/admin-login")) {
    if (hasAdminSession) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/admin") && !hasAdminSession) {
    return NextResponse.redirect(new URL("/admin-login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/admin-login"],
};
