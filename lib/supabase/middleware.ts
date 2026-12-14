import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_HOME, AUTH_COOKIE_OPTIONS, isAdminUser, LOGIN_PATH } from "@/lib/auth/config";

/**
 * Refreshes the login session and keeps signed-out visitors away from admin
 * pages.
 */
export async function guardAdminRequest(request: NextRequest) {
  let response = NextResponse.next({ request });
  let signedInAsAdmin = false;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    const supabase = createServerClient(url, key, {
      cookieOptions: AUTH_COOKIE_OPTIONS,
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(toSet, headers) {
          // Pass refreshed tokens to this request and back to the browser.
          for (const { name, value } of toSet) request.cookies.set(name, value);
          response = NextResponse.next({ request });
          for (const { name, value, options } of toSet) {
            response.cookies.set(name, value, { ...options, ...AUTH_COOKIE_OPTIONS });
          }
          for (const [header, value] of Object.entries(headers ?? {})) {
            response.headers.set(header, value);
          }
        },
      },
    });

    const { data, error } = await supabase.auth.getUser();
    signedInAsAdmin = !error && isAdminUser(data.user);
  }

  // Server action calls pass through: each action runs requireAdmin() itself,
  // and redirecting them here would break the client's response handling.
  const isAction = request.method === "POST" && request.headers.has("next-action");
  const onLoginPage = request.nextUrl.pathname === LOGIN_PATH;

  let target: string | null = null;
  if (!isAction) {
    if (!signedInAsAdmin && !onLoginPage) target = LOGIN_PATH;
    else if (signedInAsAdmin && onLoginPage) target = ADMIN_HOME;
  }

  if (!target) return response;

  const redirect = NextResponse.redirect(new URL(target, request.url), 303);
  for (const cookie of response.cookies.getAll()) redirect.cookies.set(cookie);
  redirect.headers.set("Cache-Control", "private, no-store");
  return redirect;
}
