import Link from "next/link";
import { notFound } from "next/navigation";
import AdminNav from "@/components/Admin/AdminNav";
import { requireAdmin } from "@/lib/auth/session";
import { CONTENT_TYPES, isContentType } from "@/lib/content/registry";
import { deleteContent, moveContent, toggleContent } from "../../content-actions";

const btn = "border border-outline-variant rounded-sm px-3 py-2 text-xs hover:border-primary cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed";

export default async function ContentList({ params }: { params: Promise<{ type: string }> }) {
  const { supabase } = await requireAdmin();
  const { type } = await params;
  if (!isContentType(type)) notFound();

  const config = CONTENT_TYPES[type];
  const { data, error } = await supabase.from(config.table).select("*").order("sort_order").order("created_at");
  const rows = (data ?? []) as Record<string, unknown>[];

  return (
    <main className="max-w-[820px] mx-auto px-5 py-10">
      <AdminNav current={type} />

      <div className="flex flex-wrap justify-between gap-3 mb-2">
        <h1 className="font-headline text-3xl font-bold">{config.plural}</h1>
        <Link href={`/admin/content/${type}/new`} className="bg-primary text-on-primary rounded-sm px-3 py-2 text-xs font-semibold self-start">
          New {config.label}
        </Link>
      </div>
      <p className="text-on-surface-variant text-sm mb-6">{config.help}</p>

      {error && (
        <p role="alert" className="text-secondary text-sm mb-4">
          Could not read {config.plural.toLowerCase()}: {error.message}
          {error.code === "PGRST205" || error.code === "42P01" ? " (run supabase/phase9-schema.sql in the Supabase SQL Editor first)" : ""}
        </p>
      )}
      {!error && rows.length === 0 && <p className="text-sm text-on-surface-variant">Nothing here yet.</p>}

      <ul className="flex flex-col gap-3">
        {rows.map((row, i) => {
          const id = String(row.id);
          const title = config.listTitle(row) || "(untitled)";
          const subtitle = config.listSubtitle?.(row);
          const published = row.published === true;
          return (
            <li key={id} className="border border-outline-variant bg-surface-container-low rounded-sm p-4">
              <p className="font-semibold break-words">{title}</p>
              {subtitle && <p className="text-sm text-on-surface-variant break-words">{subtitle}</p>}
              <p className={`text-xs mt-1 mb-3 ${published ? "text-primary" : "text-secondary"}`}>{published ? "Published" : "Draft"}</p>
              <div className="flex flex-wrap items-start gap-2">
                <Link href={`/admin/content/${type}/${id}`} className={btn}>Edit</Link>
                <form action={toggleContent.bind(null, type, id, !published)}>
                  <button className={btn}>{published ? "Unpublish" : "Publish"}</button>
                </form>
                <form action={moveContent.bind(null, type, id, -1)}>
                  <button className={btn} disabled={i === 0} aria-label={`Move ${title} up`}>↑</button>
                </form>
                <form action={moveContent.bind(null, type, id, 1)}>
                  <button className={btn} disabled={i === rows.length - 1} aria-label={`Move ${title} down`}>↓</button>
                </form>
                <details>
                  <summary className={btn}>Delete</summary>
                  <form action={deleteContent.bind(null, type, id)} className="mt-2">
                    <button className={`${btn} text-secondary`}>Confirm delete</button>
                  </form>
                </details>
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
