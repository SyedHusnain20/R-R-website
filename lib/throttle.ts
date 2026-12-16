/**
 * A small in-memory rate limit: `max` attempts per key, then a wait until the
 * window ends. It resets on redeploy and is per server instance, so it is a
 * speed bump, not a guarantee.
 */
export function createThrottle(max: number, windowMs: number, maxTracked = 1000) {
  const attempts = new Map<string, { count: number; resetAt: number }>();

  return {
    /** Counts an attempt. Returns the minutes to wait, or 0 if allowed. */
    register(key: string): number {
      const now = Date.now();
      const entry = attempts.get(key);

      if (!entry || entry.resetAt <= now) {
        if (attempts.size >= maxTracked) attempts.delete(attempts.keys().next().value!);
        attempts.set(key, { count: 1, resetAt: now + windowMs });
        return 0;
      }

      if (entry.count >= max) return Math.ceil((entry.resetAt - now) / 60000);
      entry.count += 1;
      return 0;
    },
    clear(key: string): void {
      attempts.delete(key);
    },
  };
}
