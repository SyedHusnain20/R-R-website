"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_HOME, isAdminUser, LOGIN_PATH } from "@/lib/auth/config";
import { loginSchema, type LoginValues } from "@/lib/auth/schema";
import { clearAttempts, registerAttempt } from "@/lib/auth/throttle";
import { createSessionClient } from "@/lib/supabase/server";

export async function login(values: LoginValues): Promise<{ error: string }> {
  const parsed = loginSchema.safeParse(values);
  if (!parsed.success) return { error: "Enter a valid email and password." };

  const supabase = await createSessionClient();
  if (!supabase) return { error: "Supabase is not configured on this server." };

  // Vercel sets x-forwarded-for itself, so visitors can't spoof it there.
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const wait = registerAttempt(ip);
  if (wait) return { error: `Too many attempts. Try again in ${wait} min.` };

  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (error.status === 429) return { error: "Too many attempts. Please wait a few minutes." };
    if (error.code === "invalid_credentials") return { error: "Incorrect email or password." };
    console.error("[admin] Sign-in failed:", error.code, error.message);
    return { error: "Could not sign in right now. Please try again." };
  }

  if (!isAdminUser(data.user)) {
    await supabase.auth.signOut({ scope: "local" });
    return { error: "This account doesn't have admin access." };
  }

  clearAttempts(ip);
  redirect(ADMIN_HOME);
}

export async function logout(): Promise<void> {
  const supabase = await createSessionClient();
  // "local" signs out this browser only, not your other devices.
  await supabase?.auth.signOut({ scope: "local" });
  redirect(LOGIN_PATH);
}
