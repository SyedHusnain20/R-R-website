import Link from "next/link";
import AdminNav from "@/components/Admin/AdminNav";
import { requireAdmin } from "@/lib/auth/session";
import type { ContactMessage } from "@/lib/contact";
import { formatDateTime } from "@/lib/format-date";
import { openMessage } from "../inbox-actions";

const btn = "border border-outline-variant rounded-sm px-3 py-2 text-xs hover:border-primary cursor-pointer";
const LIMIT = 200;

export default async function Inbox({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { supabase } = await requireAdmin();
  const archived = (await searchParams).view === "archived";
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .in("status", archived ? ["archived"] : ["new", "read"])
    .order("created_at", { ascending: false })
    .limit(LIMIT);
  const messages = (data ?? []) as ContactMessage[];

  return (
    <main className="max-w-[820px] mx-auto px-5 py-10">
      <AdminNav current="inbox" />
      <h1 className="font-headline text-3xl font-bold mb-2">Inbox</h1>
      <p className="text-on-surface-variant text-sm mb-6">Messages sent through the contact form, newest first.</p>

      <nav aria-label="Inbox views" className="flex gap-2 mb-6">
        <Link href="/admin/inbox" aria-current={archived ? undefined : "page"} className={`${btn} ${archived ? "" : "text-primary"}`}>Messages</Link>
        <Link href="/admin/inbox?view=archived" aria-current={archived ? "page" : undefined} className={`${btn} ${archived ? "text-primary" : ""}`}>Archived</Link>
      </nav>

      {error && (
        <p role="alert" className="text-secondary text-sm mb-4">
          Could not read messages: {error.message}
          {error.code === "PGRST205" || error.code === "42P01" ? " (run supabase/phase9-schema.sql in the Supabase SQL Editor first)" : ""}
        </p>
      )}
      {!error && messages.length === 0 && <p className="text-sm text-on-surface-variant">{archived ? "Nothing archived." : "No messages yet."}</p>}

      <ul className="flex flex-col gap-3">
        {messages.map((m) => (
          <li key={m.id} className="border border-outline-variant bg-surface-container-low rounded-sm p-4">
            <p className={`break-words ${m.status === "new" ? "font-bold" : ""}`}>
              {m.name}
              {m.status === "new" && <span className="ml-2 text-xs text-secondary">New</span>}
            </p>
            <p className="text-xs text-on-surface-variant">{m.project_type} · {formatDateTime(m.created_at)}</p>
            <p className="text-sm text-on-surface-variant mt-2 mb-3 break-words line-clamp-2">{m.message}</p>
            <form action={openMessage.bind(null, m.id)}>
              <button className={btn} aria-label={`Open message from ${m.name}`}>Open</button>
            </form>
          </li>
        ))}
      </ul>
      {messages.length === LIMIT && <p className="text-xs text-on-surface-variant mt-4">Showing the newest {LIMIT}.</p>}
    </main>
  );
}
