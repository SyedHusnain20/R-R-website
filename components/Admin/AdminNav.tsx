import Link from "next/link";
import { CONTENT_TYPE_KEYS, CONTENT_TYPES } from "@/lib/content/registry";

/** Section switcher shown at the top of the admin pages. `current` is "projects" or a content type. */
export default function AdminNav({ current }: { current: string }) {
  const items = [
    { key: "projects", label: "Projects", href: "/admin" },
    ...CONTENT_TYPE_KEYS.map((key) => ({ key, label: CONTENT_TYPES[key].plural, href: `/admin/content/${key}` })),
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
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
