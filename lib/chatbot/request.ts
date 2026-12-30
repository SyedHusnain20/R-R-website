import * as z from "zod";

export const MAX_QUESTION_LENGTH = 1000;
const MAX_HISTORY_MESSAGES = 8; // keep the request small & fast
const MAX_REPLY_LENGTH = 6000;

// Only these two roles: a browser must never be able to send "system" instructions.
const message = z.object({ role: z.enum(["user", "assistant"]), content: z.string() });

/**
 * The recent history from the widget, or null if it is not acceptable.
 * The request body is untrusted: anyone can call the endpoint directly.
 */
export function parseChatMessages(body: unknown) {
  const list = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(list)) return null;

  const parsed = z.array(message).min(1).safeParse(list.slice(-MAX_HISTORY_MESSAGES));
  if (!parsed.success) return null;

  const tooLong = (m: z.infer<typeof message>) =>
    m.content.length > (m.role === "user" ? MAX_QUESTION_LENGTH : MAX_REPLY_LENGTH);
  return parsed.data.some(tooLong) ? null : parsed.data;
}
