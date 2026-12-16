import "server-only";
import { createThrottle } from "@/lib/throttle";

/**
 * Slows down password guessing: 5 attempts per visitor, then a 15 minute wait.
 *
 * Counted before the password is checked, so parallel requests can't slip past
 * the limit. It is a speed bump on top of Supabase's own auth rate limits, not a
 * replacement for a long, unique password.
 */
const login = createThrottle(5, 15 * 60 * 1000);

export const registerAttempt = (key: string) => login.register(key);
export const clearAttempts = (key: string) => login.clear(key);
