import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default async function middleware(request: NextRequest) {
  // Handle auth callback and API routes first - skip auth logic
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.next();
  }

  // Create Supabase client
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req: request, res });

  // Check auth session
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const pathname = request.nextUrl.pathname;

  // Protected routes (authenticated routes)
  const protectedRoutes = ["/dashboard"];
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  // Public routes (unauthenticated routes)
  const publicRoutes = [
    "/",
    "/sign-in",
    "/sign-up",
    "/confirm-email",
    "/email-confirmed",
    "/email-verification-error",
  ];
  const isPublicRoute = publicRoutes.includes(pathname);

  // Email confirmation routes should always be accessible
  const emailRoutes = [
    "/confirm-email",
    "/email-confirmed",
    "/email-verification-error",
  ];
  const isEmailRoute = emailRoutes.some((route) => pathname.includes(route));

  // Redirect logic
  if (!session && isProtectedRoute) {
    // Redirect to sign-in if trying to access protected route without session
    const redirectUrl = new URL("/sign-in", request.url);
    return NextResponse.redirect(redirectUrl);
  }

  if (session && isPublicRoute && pathname !== "/" && !isEmailRoute) {
    // Redirect to dashboard if already logged in and trying to access auth pages
    // (but allow email confirmation routes and home page)
    const redirectUrl = new URL("/dashboard", request.url);
    return NextResponse.redirect(redirectUrl);
  }

  return res;
}

export const config = {
  // Skip all paths that should not be processed by middleware
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};
