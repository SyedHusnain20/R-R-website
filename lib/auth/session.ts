import "server-only";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";
import { isAdminUser, LOGIN_PATH } from "@/lib/auth/config";

/**
 * Call this first in EVERY admin page, server action and data function. The
 * middleware alone is not enough: server actions can be called directly.
 *
 * getUser() asks Supabase to verify the token rather than trusting the cookie.
 * Returns a client that reads and writes the database as the admin.
 */
export async function requireAdmin() {
  const supabase = await createSessionClient();
  if (!supabase) redirect(LOGIN_PATH);

  const { data, error } = await supabase.auth.getUser();
  if (error || !isAdminUser(data.user)) redirect(LOGIN_PATH);

  return { supabase, user: data.user! };
}
