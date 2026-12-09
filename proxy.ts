import { NextResponse, type NextRequest } from "next/server";

/** Only `/` runs this: Khmer-preferring browsers go to /km, everyone else gets the English home served at `/`. */
export function proxy(request: NextRequest) {
  // Browsers list languages in preference order; take the first one we support.
  const lang =
    (request.headers.get("accept-language") ?? "")
      .split(",")
      .map((tag) => tag.trim().slice(0, 2).toLowerCase())
      .find((tag) => tag === "km" || tag === "en") ?? "en";
  // Rewrite, not redirect: Google reads the site name (WebSite JSON-LD) only from the domain root, never from /en.
  return lang === "km"
    ? NextResponse.redirect(new URL("/km", request.url))
    : NextResponse.rewrite(new URL("/en", request.url));
}

export const config = { matcher: "/" };
