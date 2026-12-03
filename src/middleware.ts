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
  // Only these three networks have historical country-qualified product URLs.
  const retired = pathname.match(
    /^\/en\/buy-(?:instagram-(?:followers|likes|views|reels-views|story-views|comments)|tiktok-(?:followers|likes|views)|youtube-(?:subscribers|views|likes|watch-hours))-(usa|uk|canada|australia)\/?$/,
  );
  if (retired && ["GET", "HEAD"].includes(request.method)) {
    const target = request.nextUrl.clone();
    if (host === "followm.click" || host === "www.followm.click") {
      target.protocol = "https:";
      target.host = new URL(SITE).host;
      target.port = "";
    }
    target.pathname = "/en/buy-followers-" + retired[1];
    return NextResponse.redirect(target, 301);
  }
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
