import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const COOKIE_NAME = "groove-staff-session";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Login is the only /admin path open without a session.
  if (pathname === "/admin/login") return NextResponse.next();

  // Anything else under /admin requires a staff session.
  if (pathname.startsWith("/admin")) {
    const raw = request.cookies.get(COOKIE_NAME)?.value;
    if (!raw) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
    try {
      const parsed = JSON.parse(raw) as { role?: string };
      if (!parsed?.role) {
        const url = request.nextUrl.clone();
        url.pathname = "/admin/login";
        return NextResponse.redirect(url);
      }
    } catch {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      return NextResponse.redirect(url);
    }
  }

  // All public routes (/, /shops, /regions/*, /genres/*, /about, /submit)
  // pass through unauthenticated.
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg|ico|webp)$).*)",
  ],
};
