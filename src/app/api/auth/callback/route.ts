import { createServerSupabase } from "@/lib/supabase/supabase-server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const error = requestUrl.searchParams.get("error");
  const error_description = requestUrl.searchParams.get("error_description");

  if (error) {
    console.error("Auth callback error:", error, error_description);
    // Redirect to sign-in with error
    return NextResponse.redirect(
      new URL(
        `/sign-in?error=${encodeURIComponent(error_description || error)}`,
        requestUrl.origin
      )
    );
  }

  if (code) {
    try {
      const supabase = await createServerSupabase();

      const { data, error } = await supabase.auth.exchangeCodeForSession(code);

      if (error) {
        console.error("Error exchanging code for session:", error);
        return NextResponse.redirect(
          new URL(`/sign-in?error=auth_error`, requestUrl.origin)
        );
      }

      // Successful authentication
      if (data.user) {
        // Redirect to email-confirmed page
        return NextResponse.redirect(
          new URL(`/email-confirmed`, requestUrl.origin)
        );
      }

      // Fallback redirect
      return NextResponse.redirect(new URL(`/dashboard`, requestUrl.origin));
    } catch (error) {
      console.error("Unexpected error in auth callback:", error);
      return NextResponse.redirect(
        new URL(`/sign-in?error=unexpected_error`, requestUrl.origin)
      );
    }
  }

  // No code parameter - redirect to sign-in
  return NextResponse.redirect(
    new URL(`/sign-in?error=missing_code`, requestUrl.origin)
  );
}
