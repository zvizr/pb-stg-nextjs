import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/mw-check") {
    const res = NextResponse.next();
    res.headers.set("x-pb-mw", "active");
    return res;
  }
  if (request.nextUrl.pathname === "/mw-rewrite") {
    return NextResponse.rewrite(new URL("/api/health", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/mw-check", "/mw-rewrite"] };
