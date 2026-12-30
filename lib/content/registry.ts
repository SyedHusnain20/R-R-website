import * as z from "zod";
import { PROJECT_ICON_NAMES } from "@/lib/icons";
import { safeUrl } from "@/lib/media";

/**
 * Describes every simple "list of things" the admin can edit (Services,
 * Process steps, Testimonials, Experience, FAQ, Chatbot knowledge).
 * The admin form, the validation and
 * the server actions are all built from this one list, so adding another
 * section later means adding an entry here (plus its table and public page).
 *
 * Pure data: safe to import from both server and client code.
 */
/** "keywords" is typed as text (commas or new lines) and stored as a list. */
export type FieldKind = "text" | "textarea" | "icon" | "keywords" | "image" | "url";

export interface FieldDef {
  name: string;
  label: string;
  kind: FieldKind;
  max: number;
  required?: boolean;
  rows?: number;
  help?: string;
}

type Row = Record<string, unknown>;

export interface ContentTypeDef {
  /** Database table. Only ever taken from this registry, never from user input. */
  table: string;
  label: string;
  plural: string;
  help: string;
  fields: FieldDef[];
  /** Public pages to refresh after a change. */
  paths: string[];
  listTitle: (row: Row) => string;
  listSubtitle?: (row: Row) => string;
}

const text = (value: unknown) => (typeof value === "string" ? value : "");
const excerpt = (value: string, length = 90) => (value.length > length ? `${value.slice(0, length).trimEnd()}…` : value);

export const CONTENT_TYPES = {
  services: {
    table: "services",
    label: "service",
    plural: "Services",
    help: "The cards under “What we built” on the home page. Upload an image and link to the project or case study for each service.",
    paths: ["/"],
    fields: [
      { name: "title", label: "Title", kind: "text", max: 80, required: true },
      { name: "description", label: "Description", kind: "textarea", max: 300, rows: 3 },
      { name: "icon", label: "Icon (used when no image is uploaded)", kind: "icon", max: 40 },
      { name: "image_url", label: "Project cover picture", kind: "image", max: 1000, help: "Preview image shown inside this service card." },
      { name: "project_url", label: "Case study link", kind: "url", max: 1000, help: "A case study on this site (for example /projects/shariahease) or a full https:// link. The cover picture opens it." },
      { name: "live_url", label: "Live link (optional)", kind: "url", max: 1000, help: "The running product, as a full https:// link." },
    ],
    listTitle: (row) => text(row.title),
    listSubtitle: (row) => excerpt(text(row.description)),
  },
  "process-steps": {
    table: "process_steps",
    label: "process step",
    plural: "Process steps",
    help: "The numbered steps under “The Engineering Protocol”. The number (01, 02, …) follows the order.",
    paths: ["/"],
    fields: [
      { name: "title", label: "Title", kind: "text", max: 60, required: true },
      { name: "description", label: "Description", kind: "textarea", max: 300, rows: 3 },
    ],
    listTitle: (row) => text(row.title),
    listSubtitle: (row) => excerpt(text(row.description)),
  },
  testimonials: {
    table: "testimonials",
    label: "testimonial",
    plural: "Testimonials",
    help: "Client quotes shown on the home page. The section stays hidden while nothing is published. Only add real quotes, with the client’s permission.",
    paths: ["/"],
    fields: [
      { name: "quote", label: "Quote", kind: "textarea", max: 600, required: true, rows: 5 },
      { name: "author_name", label: "Name", kind: "text", max: 80, required: true },
      { name: "author_role", label: "Role", kind: "text", max: 80, help: "For example: Operations Manager" },
      { name: "company", label: "Company", kind: "text", max: 80 },
      { name: "image_url", label: "Client or organization picture", kind: "image", max: 1000, help: "Optional small photo of the client or their company logo." },
    ],
    listTitle: (row) => text(row.author_name),
    listSubtitle: (row) => excerpt(text(row.quote)),
  },
  experience: {
    table: "experiences",
    label: "experience entry",
    plural: "Experience",
    help: "Work history shown on the About page, grouped by person. The section stays hidden while nothing is published.",
    paths: ["/about"],
    fields: [
      { name: "person", label: "Person", kind: "text", max: 80, help: "For example: Hasnain Zainulabdin. Entries with the same name are shown together." },
      { name: "role", label: "Role", kind: "text", max: 120, required: true },
      { name: "organization", label: "Organization", kind: "text", max: 120, required: true },
      { name: "location", label: "Location", kind: "text", max: 80 },
      { name: "period", label: "Period", kind: "text", max: 80, help: "For example: Aug 2023 – Present" },
      { name: "description", label: "Description", kind: "textarea", max: 1000, rows: 5 },
    ],
    listTitle: (row) => `${text(row.role)} · ${text(row.organization)}`,
    listSubtitle: (row) => [text(row.person), text(row.period)].filter(Boolean).join(" · "),
  },
  faqs: {
    table: "faqs",
    label: "question",
    plural: "FAQ",
    help: "The questions under “System Clarifications” on the home page. The section is hidden while nothing is published.",
    paths: ["/"],
    fields: [
      { name: "question", label: "Question", kind: "text", max: 200, required: true },
      { name: "answer", label: "Answer", kind: "textarea", max: 1000, required: true, rows: 5, help: "Shown as one paragraph: line breaks are not kept." },
    ],
    listTitle: (row) => text(row.question),
    listSubtitle: (row) => excerpt(text(row.answer)),
  },
  "chatbot-knowledge": {
    table: "chatbot_knowledge",
    label: "knowledge entry",
    plural: "Chatbot",
    help: "What the website chatbot knows. It answers only from published entries. The first entry in the list is used when a question matches no keywords, so keep the company overview on top.",
    paths: [], // used by the chat API only, no public page to refresh
    fields: [
      { name: "title", label: "Title", kind: "text", max: 120, required: true },
      { name: "keywords", label: "Keywords", kind: "keywords", max: 1500, rows: 4, help: "Words or phrases a visitor might type, separated by commas or new lines." },
      { name: "content", label: "What the bot should know", kind: "textarea", max: 4000, required: true, rows: 10 },
    ],
    listTitle: (row) => text(row.title),
    listSubtitle: (row) => excerpt(text(row.content)),
  },
} satisfies Record<string, ContentTypeDef>;

export type ContentType = keyof typeof CONTENT_TYPES;
export const CONTENT_TYPE_KEYS = Object.keys(CONTENT_TYPES) as ContentType[];

export function isContentType(value: unknown): value is ContentType {
  return typeof value === "string" && Object.hasOwn(CONTENT_TYPES, value);
}

/** Cache tag for one content type. The admin panel busts it after every write. */
export const contentTag = (type: ContentType) => `content:${type}`;

function fieldSchema(field: FieldDef) {
  if (field.kind === "icon") {
    return z.enum(PROJECT_ICON_NAMES).or(z.literal("")).default("").transform((value) => value || null);
  }
  const tooLong = `${field.label} is too long (at most ${field.max} characters)`;
  if (field.kind === "image" || field.kind === "url") {
    return z
      .string()
      .trim()
      .max(field.max, tooLong)
      .default("")
      .transform((value) => value || null)
      .refine((value) => !value || safeUrl(value), `${field.label} must be an https:// link or a path starting with /`);
  }
  if (field.kind === "keywords") {
    return z.string().max(field.max, tooLong).default("").transform((value) => [
      ...new Set(value.split(/[,\n]/).map((word) => word.trim()).filter(Boolean)),
    ]);
  }
  // A required field gets NO default: in Zod 4 a default skips validation when the key is missing,
  // which would let a required field through when it is absent altogether.
  if (field.required) {
    const missing = `${field.label} is required`;
    return z.string({ error: missing }).trim().min(1, missing).max(field.max, tooLong);
  }
  return z.string().trim().max(field.max, tooLong).default("");
}

const schemas = Object.fromEntries(
  CONTENT_TYPE_KEYS.map((type) => [
    type,
    z.object(Object.fromEntries(CONTENT_TYPES[type].fields.map((field) => [field.name, fieldSchema(field)]))),
  ])
) as Record<ContentType, z.ZodObject>;

/** Validates form values (all strings) for one content type; the output is ready for the database. */
export function parseContent(type: ContentType, values: Record<string, string>) {
  return schemas[type].safeParse(values);
}

/** A database row as the strings the form works with. */
export function contentToValues(type: ContentType, row: Row | null): Record<string, string> {
  return Object.fromEntries(
    CONTENT_TYPES[type].fields.map((field) => {
      const value = row?.[field.name];
      return [field.name, Array.isArray(value) ? value.join(", ") : text(value)];
    })
  );
}
