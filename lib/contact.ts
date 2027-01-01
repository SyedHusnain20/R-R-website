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

type ProjectType = (typeof PROJECT_TYPES)[number];

/** First question of the form. Each answer maps to a project type the inbox already knows. */
export const CONTACT_JOBS: { label: string; projectType: ProjectType; example: string }[] = [
  { label: "Orders", projectType: "AI Automation", example: "We copy orders from email into Excel" },
  { label: "Reports", projectType: "Data Analytics", example: "We rebuild the same report every Monday" },
  { label: "Customer questions", projectType: "Custom Chatbots", example: "Customers ask the same things all day" },
  { label: "Stock", projectType: "AI Automation", example: "We run out of stock without noticing" },
  { label: "Invoices", projectType: "AI Automation", example: "We chase unpaid invoices by hand" },
  { label: "A website or app", projectType: "Web Application", example: "We need an app our staff can use offline" },
  { label: "Something else", projectType: "AI Automation", example: "Tell us what takes too long" },
];

export const CONTACT_TOOLS = ["Excel", "WhatsApp", "Email", "SAP", "Google Sheets", "Paper", "Something else"];

export interface ContactAnswers {
  job: string;
  tools: string[];
  details: string;
}

export const projectTypeFor = (job: string): ProjectType =>
  CONTACT_JOBS.find(({ label }) => label === job)?.projectType ?? "AI Automation";

/** The visitor's answers as the one text message the inbox and WhatsApp receive. */
export function contactMessage({ job, tools, details }: ContactAnswers): string {
  return [
    job && `Automate first: ${job}`,
    tools.length > 0 && `Uses today: ${tools.join(", ")}`,
    details.trim(),
  ]
    .filter(Boolean)
    .join("\n");
}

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
