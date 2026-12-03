import { NextRequest, NextResponse } from "next/server";
import { SITE } from "./lib/seo-origin";

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host") ||
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase()
    .split(":")[0];
  if (
    !/^\/api(?:\/|$)/.test(pathname) &&
    host === "followm.click" &&
    ["GET", "HEAD"].includes(request.method)
  ) {
    const target = new URL(SITE);
    target.pathname = pathname;
    target.search = search;
    return NextResponse.redirect(target, 301);
  }
  const headers = new Headers(request.headers);
  headers.set(
    "x-followme-page-language",
    pathname.match(/^\/(en|pt|es)(?:\/|$)/)?.[1] || "",
  );
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!api(?:/|$)|_next(?:/|$)|.*\\.[^/]+$).*)"],
};
