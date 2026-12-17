import { NextResponse, type NextRequest } from "next/server";
import { languageCookie } from "@/lib/i18n";

export function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const development = process.env.NODE_ENV === "development";
  const queryLang = request.nextUrl.searchParams.get("lang");
  const hasExplicitLang = queryLang === "en" || queryLang === "es";

  const policy = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${development ? " 'unsafe-eval'" : ""}`,
    `style-src 'self' ${development ? "'unsafe-inline'" : `'nonce-${nonce}'`}`,
    // next/image and the clipboard fallback set element style attributes.
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${development ? " ws: wss:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    ...(!development ? ["upgrade-insecure-requests"] : []),
  ].join("; ");

  const headers = new Headers(request.headers);
  headers.set("Content-Security-Policy", policy);
  headers.set("x-nonce", nonce);
  if (hasExplicitLang) {
    headers.set("x-portfolio-lang", queryLang);
  }

  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);

  if (!development) {
    response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains");
  }

  if (hasExplicitLang) {
    response.cookies.set(languageCookie, queryLang, {
      path: "/",
      maxAge: 31536000,
      sameSite: "lax",
      secure: !development,
    });
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|images/|icon.svg|opengraph-image|twitter-image|apple-icon|robots.txt|sitemap.xml|favicon.ico).*)",
  ],
};
