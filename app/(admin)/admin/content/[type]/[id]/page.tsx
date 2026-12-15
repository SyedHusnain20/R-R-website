import { notFound } from "next/navigation";
import ContentForm from "@/components/Admin/ContentForm";
import { requireAdmin } from "@/lib/auth/session";
import { CONTENT_TYPES, contentToValues, isContentType } from "@/lib/content/registry";

/** /admin/content/<type>/new creates; /admin/content/<type>/<id> edits. */
export default async function EditContent({ params }: { params: Promise<{ type: string; id: string }> }) {
  const { supabase } = await requireAdmin();
  const { type, id } = await params;
  if (!isContentType(type)) notFound();

  const config = CONTENT_TYPES[type];
  let row: Record<string, unknown> | null = null;
  if (id !== "new") {
    const { data } = await supabase.from(config.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    row = data;
  }

  return (
    <main className="max-w-[720px] mx-auto px-5 py-10">
      <h1 className="font-headline text-2xl font-bold mb-6">{row ? `Edit ${config.label}` : `New ${config.label}`}</h1>
      <ContentForm type={type} id={row ? String(row.id) : null} values={contentToValues(type, row)} published={row?.published === true} />
    </main>
  );
}
