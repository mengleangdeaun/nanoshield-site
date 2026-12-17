import { NextResponse, type NextRequest } from "next/server";

/**
 * `/` is the English home (rendered from app/[lang] via a rewrite to /en) and its canonical URL.
 * `/en` permanently redirects to `/`, so the English home has exactly one URL for search engines.
 * Khmer-preferring browsers arriving from outside the site go to /km; a click on "EN" inside the site
 * (same-site Referer) keeps them on English. Googlebot sends no Accept-Language, so it always gets English.
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/en") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url, 308);
  }

  // Browsers list languages in preference order; take the first one we support.
  const lang =
    (request.headers.get("accept-language") ?? "")
      .split(",")
      .map((tag) => tag.trim().slice(0, 2).toLowerCase())
      .find((tag) => tag === "km" || tag === "en") ?? "en";
  if (lang === "km" && !fromThisSite(request)) return NextResponse.redirect(new URL("/km", request.url));
  return NextResponse.rewrite(new URL("/en", request.url));
}

function fromThisSite(request: NextRequest) {
  const referer = request.headers.get("referer");
  if (!referer) return false;
  try {
    return new URL(referer).host === request.nextUrl.host;
  } catch {
    return false;
  }
}

export const config = { matcher: ["/", "/en"] };
