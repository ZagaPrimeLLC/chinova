import { NextResponse, type NextMiddleware } from "next/server";
import { auth } from "@/lib/auth";

const authMiddleware = auth((req) => {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!req.auth) {
      const loginUrl = new URL("/admin/login", req.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}) as unknown as NextMiddleware;

// The staff portal needs a database and an auth secret. Until both are
// configured, send /admin traffic to the public site instead of erroring.
const middleware: NextMiddleware = (req, event) => {
  if (!process.env.DATABASE_URL || !process.env.AUTH_SECRET) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return authMiddleware(req, event);
};

export default middleware;

export const config = {
  matcher: ["/admin/:path*"],
};
