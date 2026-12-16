import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { CONTENT_TYPE_KEYS, CONTENT_TYPES } from "@/lib/content/registry";

/** Section switcher shown at the top of the admin pages. `current` is "projects", "inbox" or a content type. */
export default async function AdminNav({ current }: { current: string }) {
  const { supabase } = await requireAdmin();
  // Stays null (no badge) if the table has not been created yet.
  const { count: unread } = await supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("status", "new");

  const items = [
    { key: "projects", label: "Projects", href: "/admin" },
    ...CONTENT_TYPE_KEYS.map((key) => ({ key, label: CONTENT_TYPES[key].plural, href: `/admin/content/${key}` })),
    { key: "inbox", label: "Inbox", href: "/admin/inbox" },
  ];

  return (
    <nav aria-label="Admin sections" className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-outline-variant">
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          aria-current={item.key === current ? "page" : undefined}
          className={`rounded-sm px-3 py-2 text-xs border ${
            item.key === current
              ? "border-primary text-primary"
              : "border-outline-variant text-on-surface-variant hover:border-primary"
          }`}
        >
          {item.label}{" "}
          {item.key === "inbox" && !!unread && (
            <span className="ml-1 rounded-sm bg-secondary px-1.5 text-background-custom font-semibold">
              {unread}
              <span className="sr-only"> unread</span>
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}
