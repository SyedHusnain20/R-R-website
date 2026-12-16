/**
 * Contact form rules shared by the public form, the server action and the admin
 * inbox. Pure functions: safe to import anywhere.
 */

/** The options of the form's "Project Type" list. The database constraint must allow all of them. */
export const PROJECT_TYPES = [
  "AI Automation",
  "Custom Software Development",
  "Data Analytics",
  "Digital Strategy",
  "Web Application",
  "Custom Chatbots",
] as const;

export type MessageStatus = "new" | "read" | "archived";
export const MESSAGE_STATUSES: readonly MessageStatus[] = ["new", "read", "archived"];

export interface ContactMessage {
  id: string;
  name: string;
  /** An email address or a phone / WhatsApp number. */
  email: string;
  project_type: string;
  message: string;
  status: MessageStatus;
  created_at: string;
}

/** A phone or WhatsApp number: 7 to 15 digits, with the usual separators. */
export function isPhone(value: string): boolean {
  if (!/^\+?[0-9 ().-]{7,25}$/.test(value)) return false;
  const digits = value.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

const HTML_ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => HTML_ENTITIES[c]);

/**
 * The "Reply" link for a message: WhatsApp for a number, otherwise email.
 * Stored text is untrusted (anyone can insert a message), so it is encoded.
 */
export function replyLink(contact: string, projectType: string): { href: string; label: string } {
  if (isPhone(contact)) {
    let digits = contact.replace(/\D/g, "");
    if (contact.startsWith("+")) return { href: `https://wa.me/${digits}`, label: "Reply on WhatsApp" };
    if (digits.startsWith("00")) digits = digits.slice(2);
    // A local number such as 0300… is assumed to be Pakistani.
    else if (digits.startsWith("0")) digits = `92${digits.slice(1)}`;
    return { href: `https://wa.me/${digits}`, label: "Reply on WhatsApp" };
  }
  const address = encodeURIComponent(contact).replace(/%40/g, "@");
  const subject = encodeURIComponent(`Re: your ${projectType} inquiry`);
  return { href: `mailto:${address}?subject=${subject}`, label: "Reply by email" };
}
