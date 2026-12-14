import "server-only";

/**
 * Slows down password guessing: 5 attempts per visitor, then a 15 minute wait.
 *
 * Kept in memory, so it resets on redeploy and is per server instance. It is a
 * speed bump on top of Supabase's own auth rate limits, not a replacement for a
 * long, unique password.
 */
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_TRACKED = 1000;

const attempts = new Map<string, { count: number; resetAt: number }>();

/**
 * Counts an attempt before the password is checked, so parallel requests can't
 * slip past the limit. Returns the minutes to wait, or 0 if allowed.
 */
export function registerAttempt(key: string): number {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || entry.resetAt <= now) {
    if (attempts.size >= MAX_TRACKED) attempts.delete(attempts.keys().next().value!);
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return 0;
  }

  if (entry.count >= MAX_ATTEMPTS) return Math.ceil((entry.resetAt - now) / 60000);
  entry.count += 1;
  return 0;
}

export function clearAttempts(key: string): void {
  attempts.delete(key);
}
