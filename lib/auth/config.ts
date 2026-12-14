/** Shared by the middleware, server actions and admin pages. No server-only imports. */
export const LOGIN_PATH = "/admin/login";
export const ADMIN_HOME = "/admin";

/**
 * Cookie settings for the login session. HTTP-only means JavaScript in the
 * page can't read the tokens, so an injected script can't steal the session.
 */
export const AUTH_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
} as const;

/**
 * Only accounts marked as admin may use the panel. `app_metadata` can only be
 * changed with database access (supabase/make-admin.sql), never by the user.
 * The database policies in schema.sql enforce the same rule.
 */
export function isAdminUser(user: { app_metadata?: Record<string, unknown> } | null | undefined): boolean {
  return user?.app_metadata?.role === "admin";
}
