import Link from "next/link";
import { notFound } from "next/navigation";
import * as z from "zod";
import AdminNav from "@/components/Admin/AdminNav";
import { requireAdmin } from "@/lib/auth/session";
import { replyLink, type ContactMessage } from "@/lib/contact";
import { formatDateTime } from "@/lib/format-date";
import { deleteMessage, setMessageStatus } from "../../inbox-actions";

const btn = "border border-outline-variant rounded-sm px-3 py-2 text-xs hover:border-primary cursor-pointer";

export default async function Message({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const { data, error } = await supabase.from("contact_messages").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) notFound();
  const m = data as ContactMessage;
  const reply = replyLink(m.email, m.project_type);
  const archived = m.status === "archived";

  return (
    <main className="max-w-[820px] mx-auto px-5 py-10">
      <AdminNav current="inbox" />
      <Link href={archived ? "/admin/inbox?view=archived" : "/admin/inbox"} className="text-sm text-on-surface-variant">← Back</Link>

      {/* Visitor text is rendered as plain text only, never as HTML or Markdown. */}
      <h1 className="font-headline text-3xl font-bold mt-4 mb-2 break-words">{m.name}</h1>
      <p className="text-sm break-all">{m.email}</p>
      <p className="text-xs text-on-surface-variant mt-1 mb-6">
        {m.project_type} · {formatDateTime(m.created_at)} · {m.status === "new" ? "Unread" : archived ? "Archived" : "Read"}
      </p>
      <p className="border border-outline-variant bg-surface-container-low rounded-sm p-4 text-sm leading-relaxed whitespace-pre-wrap break-words mb-6">
        {m.message}
      </p>

      <div className="flex flex-wrap items-start gap-2">
        <a href={reply.href} target="_blank" rel="noopener noreferrer" className="bg-primary text-on-primary rounded-sm px-3 py-2 text-xs font-semibold">
          {reply.label}
        </a>
        <form action={setMessageStatus.bind(null, m.id, m.status === "new" ? "read" : "new")}>
          <button className={btn}>{m.status === "new" ? "Mark as read" : "Mark as unread"}</button>
        </form>
        <form action={setMessageStatus.bind(null, m.id, archived ? "read" : "archived")}>
          <button className={btn}>{archived ? "Move to inbox" : "Archive"}</button>
        </form>
        <details>
          <summary className={btn}>Delete</summary>
          <form action={deleteMessage.bind(null, m.id)} className="mt-2">
            <button className={`${btn} text-secondary`}>Confirm delete</button>
          </form>
        </details>
      </div>
    </main>
  );
}
